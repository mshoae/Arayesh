import { Prisma } from "@prisma/client";
import { isUniqueViolation, prisma } from "@/lib/db";
import { getSetting } from "@/lib/services/settings";
import {
  ACTIVE_TICKET_STATUSES,
  CLOSED_TICKET_STATUSES,
  TICKET_STATUS_LABELS,
  type TicketStatus,
} from "@/lib/domain/tickets";
import type {
  HistoryEntry,
  MyQueueView,
  MyTicketView,
  PublicStation,
  QueueEntry,
  QueueSnapshot,
  StationQueue,
} from "@/lib/domain/queue";

/* ─────────────────────────── نوع‌ها ─────────────────────────── */

export type {
  HistoryEntry,
  MyQueueView,
  MyTicketView,
  PublicStation,
  QueueEntry,
  QueueSnapshot,
  StationQueue,
};

const ACTIVE_STATUSES = ACTIVE_TICKET_STATUSES as string[];
const CLOSED_STATUSES = CLOSED_TICKET_STATUSES as string[];
const TICKET_NUMBER_RETRIES = 4;

/** نوع تراکنش Prisma — برای اینکه پارامترهای `tx` بی‌نوعِ ضمنی نمانند. */
type Tx = Prisma.TransactionClient;

/* ─────────────────── نوشتن (خواندن/نوشتن) ─────────────────── */

export type CreateTicketResult =
  | { ok: true; ticket: { id: string; ticketNumber: number; stationId: string; stationName: string; position: number } }
  | {
      ok: false;
      reason: "station_not_found" | "station_inactive" | "already_have_ticket" | "queue_full" | "try_again";
    };

/**
 * گرفتن نوبت روی یک صندلی.
 *
 * قواعد کسب‌وکار:
 *  - هر کاربر فقط یک نوبت فعال (در انتظار یا در حال خدمت) می‌تواند داشته باشد.
 *  - صف هر صندلی سقف دارد (پیش‌فرض ۱۰) تا صف بی‌نهایت بلند نشود.
 *  - شمارهٔ نوبت سراسری و یکتاست؛ روی تابلو نمایش داده می‌شود.
 *
 * کل عمل در یک تراکنش است تا دو درخواست هم‌زمان نتوانند از سقف رد شوند.
 * ستون `ticketNumber` یکتاست؛ اگر دو درخواست هم‌زمان عدد یکسان بسازند،
 * نقض محدودیت رخ می‌دهد و با تلاش دوباره شمارهٔ بعدی گرفته می‌شود.
 */
export async function createTicket(input: {
  userId: string;
  stationId: string;
  fullName: string;
  phone: string;
  note?: string;
}): Promise<CreateTicketResult> {
  const maxWaiting = await getSetting("MAX_WAITING_PER_STATION");

  for (let attempt = 0; attempt < TICKET_NUMBER_RETRIES; attempt += 1) {
    try {
      return await prisma.$transaction(async (tx: Tx) => {
        const station = await tx.station.findUnique({ where: { id: input.stationId } });
        if (!station) return { ok: false as const, reason: "station_not_found" as const };
        if (!station.isActive) return { ok: false as const, reason: "station_inactive" as const };

        const existing = await tx.ticket.findFirst({
          where: { userId: input.userId, status: { in: ACTIVE_STATUSES } },
          select: { id: true },
        });
        if (existing) return { ok: false as const, reason: "already_have_ticket" as const };

        const waitingCount = await tx.ticket.count({
          where: { stationId: input.stationId, status: "WAITING" },
        });
        if (waitingCount >= maxWaiting) return { ok: false as const, reason: "queue_full" as const };

        const last = await tx.ticket.findFirst({
          orderBy: { ticketNumber: "desc" },
          select: { ticketNumber: true },
        });

        const ticket = await tx.ticket.create({
          data: {
            ticketNumber: (last?.ticketNumber ?? 0) + 1,
            stationId: input.stationId,
            userId: input.userId,
            fullName: input.fullName.trim(),
            phone: input.phone,
            status: "WAITING",
            note: input.note?.trim() || null,
          },
          select: { id: true, ticketNumber: true, stationId: true, createdAt: true },
        });

        const ahead = await tx.ticket.count({
          where: { stationId: input.stationId, status: "WAITING", createdAt: { lt: ticket.createdAt } },
        });

        return {
          ok: true as const,
          ticket: {
            id: ticket.id,
            ticketNumber: ticket.ticketNumber,
            stationId: ticket.stationId,
            stationName: station.name,
            position: ahead + 1,
          },
        };
      });
    } catch (error) {
      if (isUniqueViolation(error)) continue;
      throw error;
    }
  }

  return { ok: false, reason: "try_again" };
}

export type AdvanceResult =
  | { ok: true; ticketId: string; ticketNumber: number; stationName: string }
  | { ok: false; reason: "station_not_found" | "no_waiting" | "station_busy" };

/** بردن نفر بعدی صف روی صندلی. */
export async function serveNextTicket(stationId: string): Promise<AdvanceResult> {
  return prisma.$transaction(async (tx: Tx) => {
    const station = await tx.station.findUnique({ where: { id: stationId } });
    if (!station) return { ok: false as const, reason: "station_not_found" as const };

    const busy = await tx.ticket.count({ where: { stationId, status: "SERVING" } });
    if (busy > 0) return { ok: false as const, reason: "station_busy" as const };

    const next = await tx.ticket.findFirst({
      where: { stationId, status: "WAITING" },
      orderBy: { createdAt: "asc" },
      select: { id: true, ticketNumber: true },
    });
    if (!next) return { ok: false as const, reason: "no_waiting" as const };

    await tx.ticket.update({
      where: { id: next.id },
      data: { status: "SERVING", servingAt: new Date() },
    });

    return { ok: true as const, ticketId: next.id, ticketNumber: next.ticketNumber, stationName: station.name };
  });
}

export type SetTicketStatusResult =
  | { ok: true; ticket: { id: string; status: TicketStatus } }
  | { ok: false; reason: "ticket_not_found" | "invalid_transition" };

/** گذارهای مجاز وضعیت — جلوگیری از باز کردن نوبت بسته‌شده. */
const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  WAITING: ["SERVING", "CANCELLED", "NO_SHOW"],
  SERVING: ["DONE", "NO_SHOW"],
  DONE: [],
  NO_SHOW: [],
  CANCELLED: [],
};

export function canTransition(from: TicketStatus, to: TicketStatus): boolean {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
}

/** تغییر وضعیت نوبت توسط مدیر. */
export async function setTicketStatus(
  ticketId: string,
  status: TicketStatus,
): Promise<SetTicketStatusResult> {
  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
  if (!ticket) return { ok: false, reason: "ticket_not_found" };

  const from = ticket.status as TicketStatus;
  if (!canTransition(from, status)) return { ok: false, reason: "invalid_transition" };

  const data: Prisma.TicketUpdateInput = { status };
  if (status === "SERVING") data.servingAt = new Date();
  if (CLOSED_STATUSES.includes(status)) data.finishedAt = new Date();

  const updated = await prisma.ticket.update({
    where: { id: ticketId },
    data,
    select: { id: true, status: true },
  });

  return { ok: true, ticket: { id: updated.id, status: updated.status as TicketStatus } };
}

/** لغو نوبت توسط خود مشتری — فقط تا وقتی روی صندلی ننشسته باشد. */
export async function cancelOwnTicket(
  ticketId: string,
  userId: string,
): Promise<SetTicketStatusResult> {
  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
  if (!ticket || ticket.userId !== userId) return { ok: false, reason: "ticket_not_found" };
  if (ticket.status !== "WAITING") return { ok: false, reason: "invalid_transition" };

  const updated = await prisma.ticket.update({
    where: { id: ticketId },
    data: { status: "CANCELLED", finishedAt: new Date() },
    select: { id: true, status: true },
  });
  return { ok: true, ticket: { id: updated.id, status: updated.status as TicketStatus } };
}

/* ─────────────────────────── خواندن‌ها ─────────────────────────── */

/** صف کامل همهٔ صندلی‌ها + تاریخچهٔ اخیر — برای پنل مدیر. */
export async function getQueueSnapshot(historyLimit = 20): Promise<QueueSnapshot> {
  const [stations, maxWaiting, recent] = await Promise.all([
    prisma.station.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        name: true,
        sortOrder: true,
        tickets: {
          where: { status: { in: ACTIVE_STATUSES } },
          orderBy: [{ status: "asc" }, { createdAt: "asc" }],
          select: {
            id: true,
            ticketNumber: true,
            fullName: true,
            phone: true,
            status: true,
            note: true,
            createdAt: true,
            servingAt: true,
          },
        },
      },
    }),
    getSetting("MAX_WAITING_PER_STATION"),
    prisma.ticket.findMany({
      where: { status: { in: CLOSED_STATUSES } },
      orderBy: { finishedAt: "desc" },
      take: historyLimit,
      select: {
        id: true,
        ticketNumber: true,
        fullName: true,
        status: true,
        finishedAt: true,
        station: { select: { name: true } },
      },
    }),
  ]);

  const toEntry = (ticket: {
    id: string;
    ticketNumber: number;
    fullName: string;
    phone: string;
    status: string;
    note: string | null;
    createdAt: Date;
    servingAt: Date | null;
  }): QueueEntry => ({
    id: ticket.id,
    ticketNumber: ticket.ticketNumber,
    fullName: ticket.fullName,
    phone: ticket.phone,
    status: ticket.status as TicketStatus,
    note: ticket.note,
    createdAt: ticket.createdAt.toISOString(),
    servingAt: ticket.servingAt ? ticket.servingAt.toISOString() : null,
  });

  const queue: StationQueue[] = stations.map((station) => {
    const entries = station.tickets.map(toEntry);
    const serving = entries.filter((entry: QueueEntry) => entry.status === "SERVING");
    const waiting = entries.filter((entry: QueueEntry) => entry.status === "WAITING");
    return {
      station: { id: station.id, name: station.name, sortOrder: station.sortOrder },
      serving,
      waiting,
      waitingCount: waiting.length,
      capacity: maxWaiting,
      isAccepting: waiting.length < maxWaiting,
    };
  });

  return {
    stations: queue,
    history: recent.map((ticket): HistoryEntry => ({
      id: ticket.id,
      ticketNumber: ticket.ticketNumber,
      fullName: ticket.fullName,
      status: ticket.status as TicketStatus,
      stationName: ticket.station.name,
      finishedAt: ticket.finishedAt ? ticket.finishedAt.toISOString() : null,
    })),
    totals: {
      stations: queue.length,
      serving: queue.reduce((sum, item) => sum + item.serving.length, 0),
      waiting: queue.reduce((sum, item) => sum + item.waiting.length, 0),
      capacity: queue.length * maxWaiting,
    },
    generatedAt: new Date().toISOString(),
  };
}

/** صندلی‌ها با شمارش زنده — بدون اطلاعات شخصی، برای پنل مهمان. */
export async function getPublicStations(): Promise<PublicStation[]> {
  const [stations, maxWaiting] = await Promise.all([
    prisma.station.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        name: true,
        tickets: {
          where: { status: { in: ACTIVE_STATUSES } },
          select: { status: true },
        },
      },
    }),
    getSetting("MAX_WAITING_PER_STATION"),
  ]);

  return stations.map((station) => {
    const servingCount = station.tickets.filter((ticket) => ticket.status === "SERVING").length;
    const waitingCount = station.tickets.filter((ticket) => ticket.status === "WAITING").length;
    return {
      id: station.id,
      name: station.name,
      servingCount,
      waitingCount,
      capacity: maxWaiting,
      isAccepting: waitingCount < maxWaiting,
    };
  });
}

/** جایگاه یک نوبت در صف صندلی خودش (۱ یعنی نفر بعدی). */
export async function getQueuePosition(ticket: {
  stationId: string;
  status: TicketStatus;
  createdAt: Date;
}): Promise<number | null> {
  if (ticket.status !== "WAITING") return null;
  const ahead = await prisma.ticket.count({
    where: { stationId: ticket.stationId, status: "WAITING", createdAt: { lt: ticket.createdAt } },
  });
  return ahead + 1;
}

/** نمای کامل پنل مهمان: نوبت فعال من + وضعیت صندلی‌ها. */
export async function getMyQueueView(userId: string): Promise<MyQueueView> {
  const [ticket, stations] = await Promise.all([
    prisma.ticket.findFirst({
      where: { userId, status: { in: ACTIVE_STATUSES } },
      orderBy: { createdAt: "desc" },
      include: { station: { select: { id: true, name: true } } },
    }),
    getPublicStations(),
  ]);

  const capacity = stations[0]?.capacity ?? 0;
  if (!ticket) return { ticket: null, stations, capacity };

  const status = ticket.status as TicketStatus;
  return {
    ticket: {
      id: ticket.id,
      ticketNumber: ticket.ticketNumber,
      status,
      statusLabel: TICKET_STATUS_LABELS[status],
      stationId: ticket.station.id,
      stationName: ticket.station.name,
      position: await getQueuePosition({
        stationId: ticket.stationId,
        status,
        createdAt: ticket.createdAt,
      }),
      createdAt: ticket.createdAt.toISOString(),
      servingAt: ticket.servingAt ? ticket.servingAt.toISOString() : null,
    },
    stations,
    capacity,
  };
}
