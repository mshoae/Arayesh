"use client";

import { Button } from "@/components/ui";
import { Armchair, Check, Clock, Ticket, X } from "@/components/ui/icons";
import { cn, formatTime, toFa } from "@/lib/utils";
import type { QueueEntry, StationQueue } from "@/lib/api";

/**
 * ستون یک صندلی در تابلوی مدیر: نفر جاری، صف منتظرها و کنش‌ها.
 * همهٔ دکمه‌ها حداقل ۴۴px ارتفاع دارند تا با انگشت هم کار کنند.
 */
export function StationColumn({
  column,
  pending,
  onAdvance,
  onFinish,
  onNoShow,
  onCancel,
  onCall,
}: {
  column: StationQueue;
  pending: string | null;
  onAdvance: () => void;
  onFinish: (ticketId: string) => void;
  onNoShow: (ticketId: string) => void;
  onCancel: (ticketId: string) => void;
  onCall: (ticketId: string) => void;
}) {
  const current = column.serving[0] ?? null;
  const advancing = pending === `advance:${column.station.id}`;

  return (
    <section
      aria-label={`صف ${column.station.name}`}
      className="float-card flex flex-col gap-4 rounded-[1.75rem] border border-line bg-surface p-4 shadow-soft sm:p-5"
    >
      <header className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-2xl",
            current ? "bg-clay text-surface" : "bg-sage text-sage-deep",
          )}
        >
          <Armchair className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-extrabold text-ink">{column.station.name}</h3>
          <p className="mt-0.5 text-xs leading-6 text-muted">
            {current
              ? `در حال خدمت · ${toFa(column.waitingCount)} نفر در صف`
              : column.waitingCount === 0
                ? "آزاد — کسی در صف نیست"
                : `${toFa(column.waitingCount)} نفر در صف`}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold",
            column.isAccepting ? "bg-sage text-sage-deep" : "bg-paper text-muted",
          )}
        >
          {column.isAccepting ? `تا ${toFa(column.capacity)}` : "صف کامل"}
        </span>
      </header>

      {current ? (
        <div className="grid gap-3 rounded-2xl bg-pine-deep px-4 py-4 text-paper">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wide text-sand">نفر جاری</p>
              <p className="mt-1 truncate text-base font-extrabold text-surface">{current.fullName}</p>
              <p className="mt-0.5 text-xs text-paper/70" dir="ltr">
                {current.phone}
              </p>
            </div>
            <p className="shrink-0 text-3xl font-black leading-none text-sand tabular-nums" dir="ltr">
              {toFa(current.ticketNumber)}
            </p>
          </div>

          {current.note ? (
            <p className="rounded-xl bg-paper/10 px-3 py-2 text-xs leading-6 text-paper/85">
              {current.note}
            </p>
          ) : null}

          <p className="flex items-center gap-2 text-xs text-paper/70">
            <Clock className="h-3.5 w-3.5" />
            از {formatTime(current.servingAt)}
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="sand"
              size="sm"
              disabled={pending !== null}
              onClick={() => onFinish(current.id)}
            >
              <Check className="h-4 w-4" />
              {pending === `done:${current.id}` ? "…" : "تمام شد"}
            </Button>
            <Button
              variant="on-dark"
              size="sm"
              disabled={pending !== null}
              onClick={() => onNoShow(current.id)}
            >
              <X className="h-4 w-4" />
              {pending === `noshow:${current.id}` ? "…" : "نیامد"}
            </Button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-paper/50 px-4 py-6 text-center">
          <p className="text-sm font-semibold text-ink-soft">صندلی خالی است.</p>
          <p className="mt-1 text-xs leading-6 text-muted">
            {column.waitingCount > 0 ? "نفر بعدی را صدا بزن." : "هنوز نوبتی گرفته نشده."}
          </p>
        </div>
      )}

      <Button
        size="md"
        variant={current ? "outline" : "primary"}
        disabled={Boolean(current) || column.waitingCount === 0 || advancing}
        onClick={onAdvance}
      >
        <Ticket className="h-4 w-4" />
        {advancing ? "در حال صدا زدن…" : current ? "صندلی اشغال است" : "نوبت بعدی"}
      </Button>

      <div className="grid gap-2">
        <p className="text-xs font-bold text-muted">صف انتظار</p>
        {column.waiting.length === 0 ? (
          <p className="rounded-2xl bg-paper/60 px-3 py-3 text-xs leading-6 text-muted">کسی منتظر نیست.</p>
        ) : (
          <ol className="grid gap-2">
            {column.waiting.map((entry, index) => (
              <QueueRow
                key={entry.id}
                entry={entry}
                position={index + 1}
                pending={pending}
                onCall={onCall}
                onCancel={onCancel}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function QueueRow({
  entry,
  position,
  pending,
  onCall,
  onCancel,
}: {
  entry: QueueEntry;
  position: number;
  pending: string | null;
  onCall: (ticketId: string) => void;
  onCancel: (ticketId: string) => void;
}) {
  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-paper/70 px-3 py-3">
      <span
        aria-hidden="true"
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-xs font-black text-ink-soft tabular-nums"
      >
        {toFa(position)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-ink">{entry.fullName}</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-muted">
          <span dir="ltr" className="tabular-nums">{entry.phone}</span>
          <span>· نوبت {toFa(entry.ticketNumber)}</span>
          <span>· {formatTime(entry.createdAt)}</span>
        </p>
        {entry.note ? (
          <p className="mt-1 text-[11px] leading-5 text-ink-soft">«{entry.note}»</p>
        ) : null}
      </div>
      <div className="flex shrink-0 gap-1.5">
        <Button variant="outline" size="sm" disabled={pending !== null} onClick={() => onCall(entry.id)}>
          {pending === `call:${entry.id}` ? "…" : "صدا بزن"}
        </Button>
        <Button variant="ghost" size="sm" disabled={pending !== null} onClick={() => onCancel(entry.id)}>
          {pending === `cancel:${entry.id}` ? "…" : "لغو"}
        </Button>
      </div>
    </li>
  );
}
