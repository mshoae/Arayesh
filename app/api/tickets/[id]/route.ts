import { apiError, handleRouteError } from "@/lib/api/response";
import { ticketStatusSchema } from "@/lib/api/schemas";
import { requireRole } from "@/lib/auth/guard";
import { cancelOwnTicket, setTicketStatus } from "@/lib/services/tickets";

const FAILURES: Record<string, { status: number; code: string; message: string }> = {
  ticket_not_found: { status: 404, code: "TICKET_NOT_FOUND", message: "نوبت پیدا نشد." },
  invalid_transition: {
    status: 409,
    code: "INVALID_TRANSITION",
    message: "این تغییر وضعیت برای این نوبت مجاز نیست.",
  },
};

function failure(reason: string) {
  const item = FAILURES[reason];
  return apiError(item.status, item.code, item.message);
}

/** PATCH /api/tickets/:id  { status } — مدیر: تمام شد / نیامد / در حال خدمت. */
export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(req, "ADMIN");
    const { id } = await context.params;
    const { status } = ticketStatusSchema.parse(await req.json().catch(() => ({})));

    const result = await setTicketStatus(id, status);
    if (!result.ok) return failure(result.reason);

    return Response.json({ ok: true, ticket: result.ticket });
  } catch (error) {
    return handleRouteError(error);
  }
}

/** DELETE /api/tickets/:id — مهمان: لغو نوبت خودش (فقط تا قبل از نشستن روی صندلی). */
export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await requireRole(req, "GUEST");
    const { id } = await context.params;

    const result = await cancelOwnTicket(id, session.sub);
    if (!result.ok) return failure(result.reason);

    return Response.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
