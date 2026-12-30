/**
 * کلاینت سمت مرورگر برای API سامانهٔ نوبت‌دهی حضوری.
 *
 * این فایل تنها منبعِ فراخوانی API از سمت کلاینت است؛ همهٔ کامپوننت‌های
 * «use client» از همین توابع استفاده می‌کنند تا شکل پاسخ‌ها یک‌جا تعریف شود.
 *
 * نکته: نام فایل عمداً `client.ts` است. قبلاً یک `lib/api.ts` قدیمی (مربوط به
 * سامانهٔ «رزرو زمانی») وجود داشت که با پوشهٔ `lib/api/` تداخل می‌کرد و
 * `@/lib/api` را به خودش می‌کشید؛ آن فایل حذف شد.
 */

import type {
  MyQueueView,
  PublicStation,
  QueueSnapshot,
  StationDto,
} from "@/lib/domain/queue";
import type { TicketStatus } from "@/lib/domain/tickets";
import type { UserDto } from "@/lib/domain/users";

/** خطای API با کد و پیام قابل‌نمایش به کاربر. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });

  const text = await response.text();
  let body: unknown = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = null;
    }
  }

  if (!response.ok) {
    const error = (body as { error?: { code?: string; message?: string; fieldErrors?: Record<string, string> } } | null)?.error;
    throw new ApiError(
      response.status,
      error?.code ?? "UNKNOWN_ERROR",
      error?.message ?? "خطایی در سرور رخ داد. لطفاً دوباره تلاش کنید.",
      error?.fieldErrors,
    );
  }

  return body as T;
}

/* ───────────────────────────── احراز هویت ───────────────────────────── */

export type OtpChannel = "sms" | "bale";

export interface OtpRequestResult {
  ok: true;
  channel: OtpChannel;
  expiresAt: string;
  /** فقط در حالت توسعه و ارائه‌دهندهٔ mock برگردانده می‌شود. */
  devCode?: string;
}

export interface VerifyOtpResult {
  ok: true;
  needsProfile: boolean;
  user?: UserDto;
  profileToken?: string;
}

export const requestOtp = (phone: string, channel: OtpChannel = "sms") =>
  request<OtpRequestResult>("/api/auth/otp/request", {
    method: "POST",
    body: JSON.stringify({ phone, channel }),
  });

export const verifyOtp = (phone: string, code: string) =>
  request<VerifyOtpResult>("/api/auth/otp/verify", {
    method: "POST",
    body: JSON.stringify({ phone, code }),
  });

export const completeProfile = (profileToken: string, fullName: string) =>
  request<{ ok: true; user: UserDto }>("/api/auth/profile", {
    method: "POST",
    body: JSON.stringify({ profileToken, fullName }),
  });

export const loginWithPassword = (username: string, password: string) =>
  request<{ ok: true; user: UserDto }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

export const logout = () => request<{ ok: true }>("/api/auth/logout", { method: "POST" });

export const getMe = () => request<{ user: UserDto; panel: string }>("/api/me");

/* ────────────────────────────── صف و نوبت ────────────────────────────── */

/** نمای مهمان: نوبت فعال من + وضعیت صندلی‌ها. */
export const getMyQueue = () => request<MyQueueView>("/api/tickets");

/** نمای مدیر: تابلوی کامل صف. */
export const getAdminQueue = () => request<QueueSnapshot>("/api/queue");

export interface CreatedTicket {
  id: string;
  ticketNumber: number;
  stationId: string;
  stationName: string;
  position: number;
}

export const createTicket = (stationId: string, note?: string) =>
  request<{ ok: true; ticket: CreatedTicket }>("/api/tickets", {
    method: "POST",
    body: JSON.stringify({ stationId, note }),
  });

export const cancelTicket = (ticketId: string) =>
  request<{ ok: true }>(`/api/tickets/${ticketId}`, { method: "DELETE" });

export const setTicketStatus = (ticketId: string, status: TicketStatus) =>
  request<{ ok: true }>(`/api/tickets/${ticketId}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

export const advanceQueue = (stationId: string) =>
  request<{ ok: true }>("/api/queue/advance", {
    method: "POST",
    body: JSON.stringify({ stationId }),
  });

/* ────────────────────────────── صندلی‌ها ────────────────────────────── */

export const getStations = () => request<{ stations: StationDto[] }>("/api/stations");

export const createStation = (name: string) =>
  request<{ station: StationDto }>("/api/stations", {
    method: "POST",
    body: JSON.stringify({ name }),
  });

export const updateStation = (id: string, patch: { name?: string; isActive?: boolean }) =>
  request<{ station: StationDto }>(`/api/stations/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });

export type {
  HistoryEntry,
  MyQueueView,
  MyTicketView,
  PublicStation,
  QueueEntry,
  QueueSnapshot,
  StationQueue,
  StationDto,
} from "@/lib/domain/queue";
export type { TicketStatus } from "@/lib/domain/tickets";
export type { UserDto } from "@/lib/domain/users";

