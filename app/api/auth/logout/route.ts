import { serializeCookie, clearedSessionCookie } from "@/lib/auth/token";

/** POST /api/auth/logout — پاک کردن کوکی نشست. */
export async function POST() {
  const response = Response.json({ ok: true });
  response.headers.append("Set-Cookie", serializeCookie(clearedSessionCookie()));
  return response;
}
