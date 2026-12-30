import { forbidden, unauthorized } from "@/lib/api/http-error";
import { readSessionFromRequest, type SessionPayload, type SessionRole } from "@/lib/auth/token";

/**
 * مرزبندی دسترسی در لایهٔ API.
 * هر route handler با یک فراخوانی، هم احراز هویت و هم نقش را بررسی می‌کند
 * و در صورت نقص، `HttpError` پرتاب می‌شود که `handleRouteError` به پاسخ
 * استاندارد تبدیلش می‌کند. منبعِ حقیقتِ مجوزها همین‌جاست، نه Middleware.
 */
export async function requireSession(req: Request): Promise<SessionPayload> {
  const session = await readSessionFromRequest(req);
  if (!session) throw unauthorized();
  return session;
}

export async function requireRole(req: Request, role: SessionRole): Promise<SessionPayload> {
  const session = await requireSession(req);
  if (session.role !== role) {
    throw forbidden("این بخش فقط برای نقش دیگری است. از پنل درست وارد شوید.");
  }
  return session;
}
