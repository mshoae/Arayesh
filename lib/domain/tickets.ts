/** وضعیت‌های چرخهٔ عمر یک نوبت. */
export const TICKET_STATUSES = ["WAITING", "SERVING", "DONE", "NO_SHOW", "CANCELLED"] as const;
export type TicketStatus = (typeof TICKET_STATUSES)[number];

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  WAITING: "در انتظار",
  SERVING: "در حال خدمت",
  DONE: "انجام شد",
  NO_SHOW: "نیامد",
  CANCELLED: "لغو شد",
};

export function isTicketStatus(value: unknown): value is TicketStatus {
  return typeof value === "string" && (TICKET_STATUSES as readonly string[]).includes(value);
}

/** وضعیت‌هایی که نوبت در آن‌ها «فعال» است (یعنی در صف/روی صندلی حضور دارد). */
export const ACTIVE_TICKET_STATUSES: TicketStatus[] = ["WAITING", "SERVING"];

/** وضعیت‌هایی که رزرو را از رفت‌وبرگشت صف خارج می‌کنند. */
export const CLOSED_TICKET_STATUSES: TicketStatus[] = ["DONE", "NO_SHOW", "CANCELLED"];
