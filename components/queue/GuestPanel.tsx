"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { LogOut, Refresh } from "@/components/ui/icons";
import { MyTicketCard } from "@/components/queue/MyTicketCard";
import { StationPicker } from "@/components/queue/StationPicker";
import { usePolling } from "@/hooks/usePolling";
import { getMyQueue, logout } from "@/lib/api";
import { toFa } from "@/lib/utils";

const POLL_INTERVAL_MS = 7000;

/**
 * پنل مهمان. یک صفحهٔ تک‌اسکرول و موبایل‌محور:
 * بالای صفحه نوبت فعال، پایین آن صندلی‌ها برای گرفتن نوبت جدید.
 * هر ۷ ثانیه از سرور تازه می‌شود تا جایگاه در صف واقعی بماند.
 */
export function GuestPanel({ initial }: { initial: Awaited<ReturnType<typeof getMyQueue>> }) {
  const router = useRouter();
  const fetcher = useCallback(() => getMyQueue(), []);
  const { data, loading, error, refresh } = usePolling({
    fetcher,
    intervalMs: POLL_INTERVAL_MS,
  });

  const view = data ?? initial;

  async function signOut() {
    await logout().catch(() => null);
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-xs font-bold text-muted" aria-live="polite">
          {loading && !data ? "در حال به‌روزرسانی…" : view ? `صف‌ها زنده — هر ${toFa(7)} ثانیه` : ""}
        </p>
        <div className="flex items-center gap-1.5">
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

      {error && !view ? (
        <p
          role="alert"
          className="mb-5 rounded-2xl border border-danger/20 bg-danger/[0.07] px-4 py-3 text-sm font-semibold leading-7 text-danger"
        >
          {error}
        </p>
      ) : null}

      {!view ? (
        <div aria-hidden="true" className="grid gap-4">
          <div className="h-56 animate-pulse rounded-[2rem] bg-paper/70" />
          <div className="h-32 animate-pulse rounded-[1.5rem] bg-paper/70" />
        </div>
      ) : (
        <div className="grid gap-5">
          {view.ticket ? (
            <MyTicketCard ticket={view.ticket} onCancelled={() => void refresh()} />
          ) : null}

          <section aria-labelledby="stations-title" className="float-card rounded-[1.75rem] border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h2 id="stations-title" className="text-lg font-extrabold text-ink sm:text-xl">
              {view.ticket ? "صندلی‌های دیگر" : "یک صندلی انتخاب کن"}
            </h2>
            <p className="mt-1 text-sm leading-7 text-muted">
              {view.ticket
                ? "برای لغو نوبت فعلی از کارت بالا استفاده کن."
                : "روی صندلی موردنظرت بزن تا نوبت بگیری. هر صندلی تا ۱۰ نفر در صف نگه می‌دارد."}
            </p>
            <div className="mt-5">
              {view.ticket ? (
                <p className="rounded-2xl border border-dashed border-line bg-paper/60 px-4 py-6 text-center text-sm leading-7 text-muted">
                  تا وقتی نوبت فعال داری، نوبت جدید نمی‌گیری. اول همان را لغو کن.
                </p>
              ) : (
                <StationPicker stations={view.stations} onBooked={() => void refresh()} />
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
