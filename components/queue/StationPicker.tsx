"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { Armchair, Check, Info, Ticket } from "@/components/ui/icons";
import { ApiError, createTicket } from "@/lib/api";
import { cn, toFa } from "@/lib/utils";
import type { PublicStation } from "@/lib/api";

/**
 * انتخاب صندلی و گرفتن نوبت — قلب پنل مهمان.
 * هر کارت یک تاچ است؛ توضیح اختیاری پشت دکمهٔ «گرفتن نوبت» باز می‌شود
 * تا مسیر اصلی برای مشتری ایستاده کوتاه بماند.
 */
export function StationPicker({
  stations,
  onBooked,
}: {
  stations: PublicStation[];
  onBooked: (ticketId: string) => void;
}) {
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [noteFor, setNoteFor] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  async function book(station: PublicStation, withNote?: string) {
    setPendingId(station.id);
    setError("");
    try {
      const result = await createTicket(station.id, withNote);
      onBooked(result.ticket.id);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "نوبت ثبت نشد. دوباره تلاش کنید.");
    } finally {
      setPendingId(null);
    }
  }

  if (stations.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-[1.75rem] border border-dashed border-line bg-paper/50 px-5 py-12 text-center">
        <Armchair className="h-8 w-8 text-muted" />
        <p className="text-sm font-semibold text-ink-soft">فعلاً هیچ صندلی باز نیست.</p>
        <p className="max-w-xs text-xs leading-6 text-muted">
          کمی بعد دوباره سر بزن یا از مدیر بخواه صندلی‌ها را باز کند.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {error ? (
        <p
          role="alert"
          className="rounded-2xl border border-danger/20 bg-danger/[0.07] px-4 py-3 text-sm font-semibold leading-7 text-danger"
        >
          {error}
        </p>
      ) : null}

      <ul className="grid gap-3 sm:grid-cols-2">
        {stations.map((station) => {
          const full = !station.isAccepting;
          const busy = station.servingCount > 0;
          const pending = pendingId === station.id;
          const noteOpen = noteFor === station.id;

          return (
            <li key={station.id}>
              <div
                className={cn(
                  "float-card flex h-full flex-col gap-4 rounded-[1.5rem] border p-4 shadow-soft transition sm:p-5",
                  full ? "border-line bg-paper/40" : "border-line bg-surface",
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid h-11 w-11 shrink-0 place-items-center rounded-2xl",
                      full ? "bg-paper text-muted" : busy ? "bg-clay text-surface" : "bg-sage text-sage-deep",
                    )}
                  >
                    <Armchair className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-extrabold text-ink">{station.name}</p>
                    <p className="mt-0.5 text-xs leading-6 text-muted">
                      {full
                        ? `صف کامل — ${toFa(station.waitingCount)} نفر منتظر`
                        : busy
                          ? `در حال خدمت · ${toFa(station.waitingCount)} نفر جلوتر`
                          : station.waitingCount === 0
                            ? "آماده — بدون معطلی"
                            : `${toFa(station.waitingCount)} نفر در صف`}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold leading-5",
                      full
                        ? "bg-paper text-muted"
                        : busy
                          ? "bg-clay/10 text-clay-deep"
                          : "bg-sage text-sage-deep",
                    )}
                  >
                    {full ? "تکمیل" : busy ? "مشغول" : "آزاد"}
                  </span>
                </div>

                <div className="mt-auto flex items-center gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    disabled={full || pending}
                    onClick={() => void book(station, noteOpen ? note.trim() || undefined : undefined)}
                  >
                    {pending ? (
                      "در حال ثبت…"
                    ) : full ? (
                      "صف کامل"
                    ) : (
                      <>
                        <Ticket className="h-4 w-4" />
                        گرفتن نوبت
                      </>
                    )}
                  </Button>
                  <button
                    type="button"
                    aria-expanded={noteOpen}
                    aria-label={`افزودن توضیح برای ${station.name}`}
                    onClick={() => {
                      setNoteFor(noteOpen ? null : station.id);
                      setError("");
                    }}
                    className={cn(
                      "focus-ring grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border transition",
                      noteOpen ? "border-pine bg-pine/10 text-pine" : "border-line bg-paper/60 text-muted hover:text-ink",
                    )}
                  >
                    <Info className="h-4 w-4" />
                  </button>
                </div>

                {noteOpen ? (
                  <div className="grid gap-2 rounded-2xl bg-paper/70 p-3">
                    <label htmlFor={`note-${station.id}`} className="text-xs font-semibold text-ink">
                      توضیح برای مدیر (اختیاری)
                    </label>
                    <textarea
                      id={`note-${station.id}`}
                      rows={2}
                      maxLength={200}
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="مثلاً برای رنگ مو آمده‌ام."
                      className="focus-ring min-h-[3.5rem] w-full resize-none rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70"
                    />
                    <p className="text-[11px] text-muted">{toFa(note.length)} از {toFa(200)} کاراکتر</p>
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="flex items-center gap-2 text-xs leading-6 text-muted">
        <Check className="h-4 w-4 shrink-0 text-sage-deep" />
        هر نفر فقط یک نوبت فعال دارد؛ بعد از گرفتن نوبت می‌توانی لغوش کنی.
      </p>
    </div>
  );
}
