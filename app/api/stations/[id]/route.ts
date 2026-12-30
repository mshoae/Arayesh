import { apiError, handleRouteError } from "@/lib/api/response";
import { stationUpdateSchema } from "@/lib/api/schemas";
import { requireRole } from "@/lib/auth/guard";
import { updateStation } from "@/lib/services/stations";

/** PATCH /api/stations/:id  { name?, isActive? } */
export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(req, "ADMIN");
    const { id } = await context.params;
    const body = stationUpdateSchema.parse(await req.json().catch(() => ({})));

    const station = await updateStation(id, body);
    if (!station) return apiError(404, "STATION_NOT_FOUND", "صندلی پیدا نشد.");

    return Response.json({ station });
  } catch (error) {
    return handleRouteError(error);
  }
}
