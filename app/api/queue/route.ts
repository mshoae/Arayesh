import { handleRouteError } from "@/lib/api/response";
import { requireRole } from "@/lib/auth/guard";
import { getQueueSnapshot } from "@/lib/services/tickets";

export const dynamic = "force-dynamic";

/** GET /api/queue — نمای زندهٔ همهٔ صندلی‌ها + تاریخچه (ویژهٔ مدیر). */
export async function GET(req: Request) {
  try {
    await requireRole(req, "ADMIN");
    return Response.json(await getQueueSnapshot());
  } catch (error) {
    return handleRouteError(error);
  }
}
