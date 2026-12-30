import { apiError, handleRouteError } from "@/lib/api/response";
import { passwordLoginSchema } from "@/lib/api/schemas";
import { loginWithPassword } from "@/lib/services/auth";
import { serializeCookie, sessionCookie, signSession } from "@/lib/auth/token";

/**
 * ورود مدیر با یوزرنیم/پسورد.
 * POST /api/auth/login  { username, password }
 *
 * فعلاً فقط نقش ADMIN می‌تواند با رمز وارد شود؛ مهمان مسیرش پیامک است.
 * وقتی پنل آرایشگر ساخته شد، همین‌جا فهرست نقش‌های مجاز باز می‌شود.
 */
export async function POST(req: Request) {
  try {
    const { username, password } = passwordLoginSchema.parse(
      await req.json().catch(() => ({})),
    );

    const result = await loginWithPassword(username, password);
    if (!result.ok) {
      return apiError(401, "INVALID_CREDENTIALS", "نام کاربری یا رمز عبور درست نیست.");
    }
    if (result.user.role !== "ADMIN") {
      return apiError(403, "ROLE_NOT_ALLOWED", "این حساب با رمز عبور وارد نمی‌شود.");
    }

    const token = await signSession({
      sub: result.user.id,
      role: result.user.role,
      name: result.user.fullName,
      phone: result.user.phone,
    });

    const response = Response.json({ ok: true, user: result.user });
    response.headers.append("Set-Cookie", serializeCookie(sessionCookie(token)));
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
