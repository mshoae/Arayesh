"use client";

import { useCallback, useState } from "react";
import { Button, Input } from "@/components/ui";
import { Armchair, Check, Refresh, X } from "@/components/ui/icons";
import { usePolling } from "@/hooks/usePolling";
import { createStation, getStations, updateStation } from "@/lib/api";
import { cn, toFa } from "@/lib/utils";

/** مدیریت فیزیکی صندلی‌ها: افزودن، تغییر نام، و باز/بسته کردن. */
export function StationsManager() {
  const fetcher = useCallback(() => getStations(), []);
  const { data, loading, error, refresh } = usePolling({ fetcher, intervalMs: 15000 });
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const stations = data?.stations ?? [];

  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    setActionError("");
    try {
      await action();
      await refresh();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : "عملیات انجام نشد.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="stations-manager-title" className="float-card rounded-[1.75rem] border border-line bg-surface p-5 shadow-soft sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="stations-manager-title" className="text-lg font-extrabold text-ink sm:text-xl">
            صندلی‌ها
          </h2>
          <p className="mt-1 text-sm leading-7 text-muted">
            هر صندلی یک صف جدا دارد. صندلی بسته در فهرست مشتری دیده نمی‌شود ولی نوبت‌های در جریانِ آن می‌مانند.
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => void refresh()} disabled={loading}>
          <Refresh className="h-4 w-4" />
          تازه‌سازی
        </Button>
      </div>

      <form
        className="mt-5 flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) return;
          void run(async () => {
            await createStation(name.trim());
            setName("");
          });
        }}
      >
        <div className="min-w-[12rem] flex-1">
          <Input
            label="افزودن صندلی جدید"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="مثلاً صندلی ۵"
            disabled={busy}
          />
        </div>
        <Button type="submit" disabled={busy || !name.trim()}>
          افزودن
        </Button>
      </form>

      {(error || actionError) && (
        <p role="alert" className="mt-4 rounded-2xl border border-danger/20 bg-danger/[0.07] px-4 py-3 text-sm font-semibold leading-7 text-danger">
          {actionError || error}
        </p>
      )}

      <ul className="mt-5 grid gap-2">
        {stations.length === 0 && !loading ? (
          <li className="rounded-2xl border border-dashed border-line bg-paper/50 px-4 py-8 text-center text-sm text-muted">
            هنوز صندلی‌ای ثبت نشده است.
          </li>
        ) : null}

        {stations.map((station) => (
          <li
            key={station.id}
            className={cn(
              "flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl px-4 py-3",
              station.isActive ? "bg-paper/70" : "bg-paper/40",
            )}
          >
            <span aria-hidden="true" className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", station.isActive ? "bg-sage text-sage-deep" : "bg-surface text-muted")}>
              <Armchair className="h-4 w-4" />
            </span>

            {editingId === station.id ? (
              <input
                value={editName}
                onChange={(event) => setEditName(event.target.value)}
                className="focus-ring min-h-11 flex-1 rounded-xl border border-line bg-surface px-3 text-sm font-bold text-ink"
                aria-label="نام جدید صندلی"
              />
            ) : (
              <p className="min-w-0 flex-1 truncate text-sm font-extrabold text-ink">
                {station.name}
                <span className="ms-2 text-[11px] font-semibold text-muted">ترتیب {toFa(station.sortOrder)}</span>
              </p>
            )}

            <div className="flex shrink-0 flex-wrap gap-1.5">
              {editingId === station.id ? (
                <>
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={busy || !editName.trim()}
                    onClick={() =>
                      void run(async () => {
                        await updateStation(station.id, { name: editName.trim() });
                        setEditingId(null);
                      })
                    }
                  >
                    <Check className="h-4 w-4" />
                    ثبت
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>
                    انصراف
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => {
                      setEditingId(station.id);
                      setEditName(station.name);
                    }}
                  >
                    تغییر نام
                  </Button>
                  <Button
                    variant={station.isActive ? "ghost" : "accent"}
                    size="sm"
                    disabled={busy}
                    onClick={() => void run(() => updateStation(station.id, { isActive: !station.isActive }))}
                  >
                    {station.isActive ? (
                      <>
                        <X className="h-4 w-4" />
                        بستن
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4" />
                        بازکردن
                      </>
                    )}
                  </Button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
