import { apiError, handleRouteError } from "@/lib/api/response";
import { createTicketSchema } from "@/lib/api/schemas";
import { requireRole } from "@/lib/auth/guard";
import { createTicket, getMyQueueView } from "@/lib/services/tickets";
import { findUserById } from "@/lib/services/auth";

export const dynamic = "force-dynamic";

const FAILURES: Record<string, { status: number; code: string; message: string }> = {
  station_not_found: { status: 404, code: "STATION_NOT_FOUND", message: "صندلی پیدا نشد." },
  station_inactive: { status: 409, code: "STATION_INACTIVE", message: "این صندلی فعلاً بسته است." },
  already_have_ticket: {
    status: 409,
    code: "ALREADY_HAVE_TICKET",
    message: "شما همین حالا یک نوبت فعال دارید. اول همان را لغو کنید.",
  },
  queue_full: {
    status: 409,
    code: "QUEUE_FULL",
    message: "صف این صندلی تکمیل است. یک صندلی دیگر را انتخاب کنید.",
  },
  try_again: {
    status: 409,
    code: "TRY_AGAIN",
    message: "درخواست شما با درخواست هم‌زمان رد شد. لطفاً دوباره تلاش کنید.",
  },
};

/** GET /api/tickets — نوبت فعال من + وضعیت صندلی‌ها (پنل مهمان). */
export async function GET(req: Request) {
  try {
    const session = await requireRole(req, "GUEST");
    return Response.json(await getMyQueueView(session.sub));
  } catch (error) {
    return handleRouteError(error);
  }
}

/** POST /api/tickets  { stationId, note? } — گرفتن نوبت روی یک صندلی. */
export async function POST(req: Request) {
  try {
    const session = await requireRole(req, "GUEST");
    const body = createTicketSchema.parse(await req.json().catch(() => ({})));

    // نام و تلفن از دیتابیس، نه از body: منبع حقیقتِ سرور است.
    const user = await findUserById(session.sub);
    if (!user || !user.phone) {
      return apiError(422, "PROFILE_INCOMPLETE", "پروفایل شما کامل نیست. دوباره وارد شوید.");
    }

    const result = await createTicket({
      userId: user.id,
      stationId: body.stationId,
      fullName: user.fullName,
      phone: user.phone,
      note: body.note,
    });

    if (!result.ok) {
      const failure = FAILURES[result.reason];
      return apiError(failure.status, failure.code, failure.message);
    }

    return Response.json({ ok: true, ticket: result.ticket }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
