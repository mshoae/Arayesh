import type { TicketStatus } from "./tickets";

/**
 * انواع مشترکِ نمای صف.
 *
 * این ماژول هیچ وابستگی‌ای به دیتابیس یا سرور ندارد تا هم در Route Handler
 * (سمت سرور) و هم در کامپوننت‌های کلاینت قابل import باشد.
 * تاریخ‌ها به‌صورت رشتهٔ ISO برمی‌گردند تا قرارداد JSON یک‌دست بماند.
 */

export interface QueueEntry {
  id: string;
  ticketNumber: number;
  fullName: string;
  phone: string;
  status: TicketStatus;
  note: string | null;
  createdAt: string;
  servingAt: string | null;
}

export interface StationQueue {
  station: { id: string; name: string; sortOrder: number };
  serving: QueueEntry[];
  waiting: QueueEntry[];
  waitingCount: number;
  capacity: number;
  isAccepting: boolean;
}

export interface HistoryEntry {
  id: string;
  ticketNumber: number;
  fullName: string;
  status: TicketStatus;
  stationName: string;
  finishedAt: string | null;
}

export interface QueueSnapshot {
  stations: StationQueue[];
  history: HistoryEntry[];
  totals: { stations: number; serving: number; waiting: number; capacity: number };
  generatedAt: string;
}

/** نگاه مشتری: فقط شمارش‌ها، بدون نام و تلفن بقیه (حریم خصوصی). */
export interface PublicStation {
  id: string;
  name: string;
  servingCount: number;
  waitingCount: number;
  capacity: number;
  isAccepting: boolean;
}

export interface MyTicketView {
  id: string;
  ticketNumber: number;
  status: TicketStatus;
  statusLabel: string;
  stationId: string;
  stationName: string;
  position: number | null;
  createdAt: string;
  servingAt: string | null;
}

export interface MyQueueView {
  ticket: MyTicketView | null;
  stations: PublicStation[];
  capacity: number;
}

/** صندلی از دید مدیر. */
export interface StationDto {
  id: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
}
