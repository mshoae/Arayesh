import { redirect } from "next/navigation";
import { getSession, type SessionPayload } from "@/lib/auth/session";
import { panelFor } from "@/lib/panels";
import type { Role } from "@/lib/domain/roles";

/**
 * نگهبان سمت Server Component.
 * Middleware اولین لایه است (هدایت به /login با پارامتر next)؛ این تابع
 * لایهٔ دوم است تا اگر کسی مستقیم به صفحهٔ نقش دیگر برود، نشت داده نداشته باشیم.
 */
export async function requireServerRole(role: Role): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== role) redirect(panelFor(session.role));
  return session;
}
