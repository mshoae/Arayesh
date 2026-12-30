import { apiError, handleRouteError } from "@/lib/api/response";
import { profileSetupSchema } from "@/lib/api/schemas";
import { completeGuestProfile } from "@/lib/services/auth";
import { serializeCookie, sessionCookie, verifyProfileSetupToken, signSession } from "@/lib/auth/token";

/**
 * تکمیل پروفایل مهمان در اولین ورود.
 * POST /api/auth/profile  { profileToken, fullName }
 */
export async function POST(req: Request) {
  try {
    const { profileToken, fullName } = profileSetupSchema.parse(
      await req.json().catch(() => ({})),
    );

    const phone = await verifyProfileSetupToken(profileToken);
    if (!phone) {
      return apiError(401, "PROFILE_TOKEN_INVALID", "لایهٔ احراز هویت منقضی شده. دوباره کد بگیرید.");
    }

    const user = await completeGuestProfile(phone, fullName);
    const token = await signSession({
      sub: user.id,
      role: user.role,
      name: user.fullName,
      phone: user.phone,
    });

    const response = Response.json({ ok: true, user });
    response.headers.append("Set-Cookie", serializeCookie(sessionCookie(token)));
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
