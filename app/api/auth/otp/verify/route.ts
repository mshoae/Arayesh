import { apiError, handleRouteError } from "@/lib/api/response";
import { otpVerifySchema } from "@/lib/api/schemas";
import { verifyOtp } from "@/lib/auth/otp";
import { findUserByPhone } from "@/lib/services/auth";
import {
  serializeCookie,
  sessionCookie,
  signProfileSetupToken,
  signSession,
} from "@/lib/auth/token";

const OTP_ERRORS: Record<string, string> = {
  not_found: "کدی برای این شماره پیدا نشد. دوباره درخواست کد بدهید.",
  expired: "کد منقضی شده است. کد جدید بگیرید.",
  too_many_attempts: "تعداد تلاش بیش از حد مجاز است. کد جدید بگیرید.",
  mismatch: "کد واردشده درست نیست.",
};

/**
 * بررسی کد یک‌بارمصرف.
 * POST /api/auth/otp/verify  { phone, code }
 *
 * دو خروجی ممکن:
 *  - پروفایل کامل است ⇒ نشست صادر و کوکی گذاشته می‌شود.
 *  - اولین ورود است ⇒ `needsProfile: true` به‌همراه `profileToken` کوتاه‌مدت
 *    برمی‌گردد تا مرحلهٔ «نام و نام خانوادگی» گرفته شود. (کد OTP یک‌بارمصرف
 *    است و نمی‌توان آن را برای مرحلهٔ دوم دوباره استفاده کرد.)
 */
export async function POST(req: Request) {
  try {
    const { phone, code } = otpVerifySchema.parse(await req.json().catch(() => ({})));

    const result = await verifyOtp(phone, code);
    if (!result.ok) {
      return apiError(400, `OTP_${result.reason.toUpperCase()}`, OTP_ERRORS[result.reason]);
    }

    const user = await findUserByPhone(phone);
    if (!user || !user.fullName.trim()) {
      return Response.json({
        ok: true,
        needsProfile: true,
        profileToken: await signProfileSetupToken(phone),
      });
    }

    const token = await signSession({
      sub: user.id,
      role: user.role,
      name: user.fullName,
      phone: user.phone,
    });

    const response = Response.json({ ok: true, needsProfile: false, user });
    response.headers.append("Set-Cookie", serializeCookie(sessionCookie(token)));
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
