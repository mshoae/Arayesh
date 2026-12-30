"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { Armchair, Check, Clock, LogOut, Refresh, Ticket, Users, X } from "@/components/ui/icons";
import { StationColumn } from "@/components/admin/StationColumn";
import { usePolling } from "@/hooks/usePolling";
import { advanceQueue, getAdminQueue, logout, setTicketStatus } from "@/lib/api";
import { cn, toFa } from "@/lib/utils";
import type { QueueSnapshot } from "@/lib/api";

const POLL_INTERVAL_MS = 5000;

/**
 * تابلوی صف — خانهٔ اصلی پنل مدیر.
 * یک ستون برای هر صندلی: نفر روی صندلی، صف منتظرها، و دکمهٔ «نوبت بعدی».
 * هر ۵ ثانیه از سرور تازه می‌شود تا اگر مشتری هم‌زمان نوبت گرفت، مدیر ببیند.
 */
export function QueueBoard({ initial }: { initial: QueueSnapshot }) {
  const router = useRouter();
  const fetcher = useCallback(() => getAdminQueue(), []);
  const { data, loading, error, refresh } = usePolling({ fetcher, intervalMs: POLL_INTERVAL_MS });
  const [pending, setPending] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  const snapshot = data ?? initial;

  async function run(key: string, action: () => Promise<unknown>) {
    setPending(key);
    setActionError("");
    try {
      await action();
      await refresh();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : "عملیات انجام نشد.");
    } finally {
      setPending(null);
    }
  }

  async function signOut() {
    await logout().catch(() => null);
    router.push("/login");
    router.refresh();
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <StatStrip totals={snapshot.totals} />
        <div className="flex items-center gap-1.5">
          <span aria-live="polite" className="text-xs font-bold text-muted">
            {loading && !data ? "در حال به‌روزرسانی…" : ""}
          </span>
          <Button variant="ghost" size="sm" onClick={() => void refresh()} disabled={loading}>
            <Refresh className="h-4 w-4" />
            تازه‌سازی
          </Button>
          <Button variant="ghost" size="sm" onClick={() => void signOut()}>
            <LogOut className="h-4 w-4" />
            خروج
          </Button>
        </div>
      </div>

      {(error || actionError) && (
        <p
          role="alert"
          className="mb-5 rounded-2xl border border-danger/20 bg-danger/[0.07] px-4 py-3 text-sm font-semibold leading-7 text-danger"
        >
          {actionError || error}
        </p>
      )}

      {snapshot.stations.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[1.75rem] border border-dashed border-line bg-paper/50 px-5 py-14 text-center">
          <Armchair className="h-8 w-8 text-muted" />
          <p className="text-sm font-semibold text-ink-soft">هنوز صندلی‌ای ثبت نشده است.</p>
          <p className="max-w-xs text-xs leading-6 text-muted">
            از بخش «صندلی‌ها» اولین صندلی را اضافه کن تا صف‌ها اینجا باز شوند.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {snapshot.stations.map((column) => (
            <StationColumn
              key={column.station.id}
              column={column}
              pending={pending}
              onAdvance={() => void run(`advance:${column.station.id}`, () => advanceQueue(column.station.id))}
              onFinish={(ticketId) => void run(`done:${ticketId}`, () => setTicketStatus(ticketId, "DONE"))}
              onNoShow={(ticketId) => void run(`noshow:${ticketId}`, () => setTicketStatus(ticketId, "NO_SHOW"))}
              onCancel={(ticketId) => void run(`cancel:${ticketId}`, () => setTicketStatus(ticketId, "CANCELLED"))}
              onCall={(ticketId) => void run(`call:${ticketId}`, () => setTicketStatus(ticketId, "SERVING"))}
            />
          ))}
        </div>
      )}

      {snapshot.history.length > 0 ? (
        <section aria-labelledby="history-title" className="float-card mt-6 rounded-[1.75rem] border border-line bg-surface p-5 shadow-soft sm:p-6">
          <h2 id="history-title" className="text-lg font-extrabold text-ink">
            نوبت‌های پایان‌یافته
          </h2>
          <p className="mt-1 text-sm leading-7 text-muted">آخرین {toFa(snapshot.history.length)} نوبت بسته‌شده.</p>
          <ul className="mt-4 grid gap-2">
            {snapshot.history.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-paper/60 px-4 py-3 text-sm"
              >
                <span className="font-black tabular-nums text-ink" dir="ltr">
                  {toFa(entry.ticketNumber)}
                </span>
                <span className="font-semibold text-ink-soft">{entry.fullName}</span>
                <span className="text-xs text-muted">{entry.stationName}</span>
                <span
                  className={cn(
                    "ms-auto rounded-full px-2.5 py-1 text-[11px] font-bold",
                    entry.status === "DONE" ? "bg-sage text-sage-deep" : "bg-paper text-muted",
                  )}
                >
                  {entry.status === "DONE" ? "انجام شد" : entry.status === "NO_SHOW" ? "نیامد" : "لغو شد"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function StatStrip({ totals }: { totals: QueueSnapshot["totals"] }) {
  const stats = [
    { label: "صندلی فعال", value: totals.stations, Icon: Armchair },
    { label: "روی صندلی", value: totals.serving, Icon: Clock },
    { label: "در صف انتظار", value: totals.waiting, Icon: Users },
    { label: "ظرفیت کل صف", value: totals.capacity, Icon: Ticket },
  ];

  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {stats.map(({ label, value, Icon }) => (
        <div key={label} className="float-card flex items-center gap-2.5 rounded-2xl border border-line bg-surface px-3 py-2.5">
          <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sage text-sage-deep">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <dt className="truncate text-[11px] font-semibold text-muted">{label}</dt>
            <dd className="text-base font-black leading-6 text-ink tabular-nums">{toFa(value)}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

// exports kept local on purpose: X/Check are used by StationColumn.
void X;
void Check;
