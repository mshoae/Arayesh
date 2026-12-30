import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession, type SessionPayload } from "@/lib/auth/token";

/**
 * کمکی‌های سمت Server Component.
 * هستهٔ توکن در `lib/auth/token.ts` است تا Middleware و Route Handlerها
 * (اجرای edge) مجبور نباشند `next/headers` را import کنند.
 */
export * from "@/lib/auth/token";

/** نشست کاربر جاری از روی کوکی؛ برای صفحه‌های سروری. */
export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}
