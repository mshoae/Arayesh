"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { Clock, Ticket as TicketIcon, X } from "@/components/ui/icons";
import { ApiError, cancelTicket } from "@/lib/api";
import { cn, formatTime, toFa } from "@/lib/utils";
import type { MyTicketView } from "@/lib/api";

/**
 * کارت نوبت فعال مشتری: شمارهٔ بزرگ، جایگاه در صف، و دکمهٔ لغو.
 * داده از سرور می‌آید و هر چند ثانیه با usePolling تازه می‌شود.
 */
export function MyTicketCard({
  ticket,
  onCancelled,
}: {
  ticket: MyTicketView;
  onCancelled: () => void;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const serving = ticket.status === "SERVING";

  async function cancel() {
    setPending(true);
    setError("");
    try {
      await cancelTicket(ticket.id);
      onCancelled();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "لغو انجام نشد.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      aria-label="نوبت شما"
      className={cn(
        "float-card relative isolate overflow-hidden rounded-[2rem] px-5 py-6 text-paper shadow-lift sm:px-7 sm:py-8",
        serving ? "bg-sage-deep" : "bg-pine-deep",
      )}
    >
      <div aria-hidden="true" className="absolute -left-14 -top-16 h-52 w-52 rounded-full border border-sand/15" />
      <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-clay/25 blur-2xl" />

      <div className="relative z-10">
        <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-sand">
          <TicketIcon className="h-4 w-4" />
          نوبت شما
        </p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <p className="text-6xl font-black leading-none text-surface tabular-nums sm:text-7xl" dir="ltr">
            {toFa(ticket.ticketNumber)}
          </p>
          <div className="text-right">
            <p className="text-sm font-extrabold text-surface">{ticket.stationName}</p>
            <p className="mt-1 text-xs leading-6 text-paper/75">{ticket.statusLabel}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 border-t border-paper/15 pt-5 sm:grid-cols-2">
          <p className="flex items-center gap-2.5 text-sm leading-7 text-paper/85">
            <Clock className="h-4 w-4 shrink-0 text-sand" />
            {serving
              ? "نوبت شماست — به صندلی بروید."
              : ticket.position === null
                ? "در صف هستید."
                : ticket.position === 1
                  ? "نفر بعدی هستید."
                  : `${toFa(ticket.position)} نفر جلوتر از شما.`}
          </p>
          <p className="text-sm leading-7 text-paper/70 sm:text-left">
            ثبت: {formatTime(ticket.createdAt)}
          </p>
        </div>

        {!serving ? (
          <div className="mt-5">
            <Button variant="on-dark" size="sm" disabled={pending} onClick={() => void cancel()}>
              <X className="h-4 w-4" />
              {pending ? "در حال لغو…" : "لغو نوبت"}
            </Button>
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="mt-4 rounded-2xl bg-paper/10 px-4 py-3 text-sm font-semibold leading-7 text-surface">
            {error}
          </p>
        ) : null}
      </div>
    </section>
  );
}
