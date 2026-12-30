import { apiError, handleRouteError } from "@/lib/api/response";
import { advanceQueueSchema } from "@/lib/api/schemas";
import { requireRole } from "@/lib/auth/guard";
import { serveNextTicket } from "@/lib/services/tickets";

const REASONS: Record<string, { status: number; code: string; message: string }> = {
  station_not_found: { status: 404, code: "STATION_NOT_FOUND", message: "صندلی پیدا نشد." },
  station_busy: { status: 409, code: "STATION_BUSY", message: "این صندلی هنوز اشغال است. اول نوبت جاری را تمام کنید." },
  no_waiting: { status: 409, code: "NO_WAITING", message: "کسی در صف این صندلی منتظر نیست." },
};

/** POST /api/queue/advance  { stationId } — فراخوانی نوبت بعدی روی یک صندلی. */
export async function POST(req: Request) {
  try {
    await requireRole(req, "ADMIN");
    const { stationId } = advanceQueueSchema.parse(await req.json().catch(() => ({})));

    const result = await serveNextTicket(stationId);
    if (!result.ok) {
      const failure = REASONS[result.reason];
      return apiError(failure.status, failure.code, failure.message);
    }

    return Response.json({ ok: true, ticket: result });
  } catch (error) {
    return handleRouteError(error);
  }
}
