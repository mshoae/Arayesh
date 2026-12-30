import { apiError, handleRouteError } from "@/lib/api/response";
import { otpRequestSchema } from "@/lib/api/schemas";
import { requestOtp } from "@/lib/auth/otp";
import { createSmsProvider } from "@/lib/sms/provider";
import { env } from "@/lib/env";

/**
 * ارسال کد یک‌بارمصرف به شمارهٔ تلفن.
 * POST /api/auth/otp/request  { phone, channel?: "sms" | "bale" }
 *
 * کانال `sms` پیامک متنی به شمارهٔ تلفن می‌فرستد و کانال `bale` پیام را از
 * طریق پیام‌رسان بله (با همان شمارهٔ تلفن) تحویل می‌دهد.
 */
export async function POST(req: Request) {
  try {
    const body = otpRequestSchema.parse(await req.json().catch(() => ({})));
    const result = await requestOtp(body.phone);

    if (!result.ok) {
      return apiError(
        429,
        result.reason === "cooldown" ? "OTP_COOLDOWN" : "OTP_RATE_LIMITED",
        result.reason === "cooldown"
          ? `تا ${result.retryAfterSeconds} ثانیهٔ دیگر دوباره تلاش کنید.`
          : "تعداد درخواست کد بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.",
        { retryAfterSeconds: result.retryAfterSeconds },
      );
    }

    const provider = createSmsProvider(body.channel);
    
    console.log(`[otp-request] Phone: ${body.phone}, Channel: ${body.channel}, Provider: ${provider.name}`);

    // در production هرگز نباید کد به‌جای ارسال واقعی در لاگ بماند.
    if (provider.name === "mock" && env.isProduction) {
      return apiError(
        503,
        "SMS_NOT_CONFIGURED",
        body.channel === "bale"
          ? "سرویس بله تنظیم نشده است. لطفاً از پیامک استفاده کنید."
          : "سرویس پیامک تنظیم نشده است. لطفاً بعداً دوباره تلاش کنید.",
      );
    }

    const text =
      body.channel === "bale"
        ? `کد ورود شما به سامانهٔ نوبت‌دهی (بله): ${result.code}\nاین کد تا ۵ دقیقه اعتبار دارد.`
        : `کد ورود شما به سامانهٔ نوبت‌دهی: ${result.code}\nاین کد تا ۵ دقیقه اعتبار دارد.`;

    try {
      await provider.send({ to: body.phone, text });
    } catch (error) {
      console.error("[otp] ارسال کد ناموفق بود:", error);
      return apiError(
        502,
        "SMS_FAILED",
        body.channel === "bale"
          ? "ارسال پیام در بله انجام نشد. لطفاً کمی بعد یا با پیامک دوباره تلاش کنید."
          : "ارسال پیامک انجام نشد. لطفاً کمی بعد دوباره تلاش کنید.",
      );
    }

    // در حالت توسعه و وقتی ارائه‌دهندهٔ واقعی تنظیم نشده، کد را برمی‌گردانیم
    // تا بتوان بدون سرویس پیامک هم سیستم را تست کرد.
    const exposeCode = provider.name === "mock" && !env.isProduction;
    return Response.json({
      ok: true,
      channel: body.channel,
      expiresAt: result.expiresAt.toISOString(),
      ...(exposeCode ? { devCode: result.code } : {}),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
