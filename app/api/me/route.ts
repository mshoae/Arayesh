import { handleRouteError } from "@/lib/api/response";
import { requireSession } from "@/lib/auth/guard";
import { panelFor } from "@/lib/panels";

/** GET /api/me — کاربر جاری و مسیر پنالش. */
export async function GET(req: Request) {
  try {
    const session = await requireSession(req);
    return Response.json({
      user: { id: session.sub, name: session.name, role: session.role, phone: session.phone },
      panel: panelFor(session.role),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
