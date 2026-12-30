import { handleRouteError } from "@/lib/api/response";
import { stationCreateSchema } from "@/lib/api/schemas";
import { requireRole } from "@/lib/auth/guard";
import { createStation, listStations } from "@/lib/services/stations";

export const dynamic = "force-dynamic";

/** GET /api/stations — همهٔ صندلی‌ها با وضعیت فعال/غیرفعال (مدیر). */
export async function GET(req: Request) {
  try {
    await requireRole(req, "ADMIN");
    return Response.json({ stations: await listStations() });
  } catch (error) {
    return handleRouteError(error);
  }
}

/** POST /api/stations  { name } — افزودن صندلی جدید. */
export async function POST(req: Request) {
  try {
    await requireRole(req, "ADMIN");
    const body = stationCreateSchema.parse(await req.json().catch(() => ({})));
    return Response.json({ station: await createStation(body) }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
