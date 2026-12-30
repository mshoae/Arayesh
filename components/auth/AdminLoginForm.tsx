"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { ArrowLeft, Lock } from "@/components/ui/icons";
import { ApiError, loginWithPassword } from "@/lib/api";
import { panelFor } from "@/lib/panels";

/** ورود مدیر با نام کاربری و رمز عبور. */
export function AdminLoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await loginWithPassword(username.trim(), password);
      router.push(next || panelFor(result.user.role));
      router.refresh();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "ورود انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="float-card mt-6 grid gap-5 rounded-[1.75rem] border border-line bg-surface p-5 shadow-soft sm:p-7" noValidate>
      <header className="flex items-start gap-3.5">
        <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-clay text-surface">
          <Lock className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-ink sm:text-xl">ورود مدیر</h2>
          <p className="mt-1 text-sm leading-7 text-muted">
            این بخش فقط برای مدیر آرایشگاه است. مشتری‌ها با پیامک وارد می‌شوند.
          </p>
        </div>
      </header>

      <Input
        label="نام کاربری"
        name="username"
        autoComplete="username"
        dir="ltr"
        placeholder="admin"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        disabled={busy}
      />
      <Input
        label="رمز عبور"
        name="password"
        type="password"
        autoComplete="current-password"
        dir="ltr"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={error || undefined}
        disabled={busy}
      />

      <Button type="submit" size="lg" disabled={busy || !username || !password}>
        {busy ? "در حال ورود…" : "ورود به پنل مدیر"}
        <ArrowLeft className="h-4 w-4" />
      </Button>
    </form>
  );
}
