"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { OtpInput } from "@/components/auth/OtpInput";
import { ArrowLeft, MessageSquare, Phone, User } from "@/components/ui/icons";
import { ApiError, completeProfile, requestOtp, verifyOtp, type OtpChannel } from "@/lib/api";
import { cn } from "@/lib/utils";
import { panelFor } from "@/lib/panels";
import { toEnDigits, toFa } from "@/lib/utils";
import { isValidIranMobile } from "@/lib/phone";

type Step = "phone" | "otp" | "profile";

const RESEND_COOLDOWN_SECONDS = 60;

/**
 * ورود مهمان با شمارهٔ تلفن و کد پیامکی.
 *
 * سه گام: شماره ← کد ← (فقط اولین بار) نام و نام خانوادگی.
 * کد OTP یک‌بارمصرف است؛ پس از تأیید، اگر پروفایل کامل نبود سرور
 * `profileToken` کوتاه‌مدت می‌دهد تا گام نام بدون گرفتن کد جدید طی شود.
 */
export function GuestLoginFlow({ next }: { next?: string }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [profileToken, setProfileToken] = useState("");
  const [devCode, setDevCode] = useState("");
  const [channel, setChannel] = useState<OtpChannel>("sms");
  const [sentChannel, setSentChannel] = useState<OtpChannel>("sms");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  function done(role: string) {
    router.push(next || panelFor(role as "GUEST"));
    router.refresh();
  }

  async function sendCode(targetPhone = phone, targetChannel = channel) {
    setBusy(true);
    setError("");
    try {
      const result = await requestOtp(targetPhone, targetChannel);
      setPhone(targetPhone);
      setSentChannel(targetChannel);
      setDevCode(result.devCode ?? "");
      setStep("otp");
      setCode("");
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "ارسال کد انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  function submitPhone(event: React.FormEvent) {
    event.preventDefault();
    const normalized = toEnDigits(phone).trim();
    if (!isValidIranMobile(normalized)) {
      setError("شمارهٔ موبایل را با ۰ یا ۹ و ۱۱ رقم وارد کنید.");
      return;
    }
    void sendCode(normalized);
  }

  async function submitCode(event: React.FormEvent) {
    event.preventDefault();
    if (code.length !== 6) {
      setError("کد ۶ رقمی را کامل وارد کنید.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await verifyOtp(phone, code);
      if (result.needsProfile && result.profileToken) {
        setProfileToken(result.profileToken);
        setStep("profile");
        return;
      }
      if (result.user) done(result.user.role);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "کد درست نیست. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function submitProfile(event: React.FormEvent) {
    event.preventDefault();
    if (fullName.trim().length < 3) {
      setError("نام و نام خانوادگی را کامل وارد کنید.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await completeProfile(profileToken, fullName.trim());
      done(result.user.role);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "ثبت نام انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="float-card rounded-[1.75rem] border border-line bg-surface p-5 shadow-soft sm:p-7">
      <StepHeader step={step} />

      {step === "phone" ? (
        <form onSubmit={submitPhone} className="mt-6 grid gap-5" noValidate>
          <div>
            <p className="mb-2 text-sm font-semibold text-ink">کد را از کجا بگیری؟</p>
            <div role="radiogroup" aria-label="روش دریافت کد" className="grid grid-cols-2 gap-2">
              {(
                [
                  { value: "sms", title: "پیامک", desc: "به شمارهٔ تلفن" },
                  { value: "bale", title: "بله", desc: "پیام‌رسان بله" },
                ] as const
              ).map((option) => {
                const active = channel === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={busy}
                    onClick={() => setChannel(option.value)}
                    className={cn(
                      "focus-ring flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-right transition",
                      active
                        ? "border-pine bg-pine text-paper shadow-soft"
                        : "border-line bg-surface text-ink-soft hover:border-pine/30 hover:bg-paper",
                    )}
                  >
                    <span className="text-sm font-bold">{option.title}</span>
                    <span className={cn("text-[11px] font-semibold", active ? "text-paper/80" : "text-muted")}>
                      {option.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <Input
            label="شمارهٔ موبایل"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            hint="یک پیامک تأیید برایتان می‌آید؛ هزینه‌ای ندارد."
            value={phone}
            onChange={(event) => setPhone(toEnDigits(event.target.value))}
            error={error || undefined}
            disabled={busy}
          />
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? "در حال ارسال…" : "دریافت کد تأیید"}
            <MessageSquare className="h-4 w-4" />
          </Button>
        </form>
      ) : null}

      {step === "otp" ? (
        <form onSubmit={submitCode} className="mt-6 grid gap-5" noValidate>
          <p className="text-center text-sm leading-7 text-muted">
            کد ۶ رقمی ارسال‌شده {sentChannel === "bale" ? "در پیام‌رسان بله" : "با پیامک"} به{" "}
            <span dir="ltr" className="font-bold text-ink">{toFa(phone)}</span> را وارد کنید.
          </p>

          <OtpInput onChange={setCode} disabled={busy} invalid={Boolean(error)} />

          {devCode ? (
            <p
              role="status"
              className="rounded-2xl border border-dashed border-clay/40 bg-clay/10 px-4 py-3 text-center text-sm font-bold text-clay-deep"
              dir="ltr"
            >
              کد حالت توسعه: {devCode}
            </p>
          ) : null}

          {error ? (
            <p role="alert" className="text-center text-sm font-semibold leading-7 text-danger">
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" disabled={busy || code.length !== 6}>
            {busy ? "در حال بررسی…" : "ورود"}
            <ArrowLeft className="h-4 w-4" />
          </Button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="ghost" size="sm" onClick={() => { setStep("phone"); setError(""); }}>
              تغییر شماره
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={busy || cooldown > 0}
              onClick={() => void sendCode(phone, sentChannel)}
            >
              {cooldown > 0 ? `ارسال مجدد تا ${toFa(cooldown)} ثانیه` : "ارسال کد جدید"}
            </Button>
          </div>
        </form>
      ) : null}

      {step === "profile" ? (
        <form onSubmit={submitProfile} className="mt-6 grid gap-5" noValidate>
          <p className="text-center text-sm leading-7 text-muted">
            شمارهٔ شما تأیید شد. برای اولین ورود، اسم و فامیلت را بنویس تا پرونده‌ات ساخته شود.
          </p>
          <Input
            label="نام و نام خانوادگی"
            name="fullName"
            autoComplete="name"
            placeholder="مثلاً مریم احمدی"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            error={error || undefined}
            disabled={busy}
          />
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? "در حال ثبت…" : "ادامه و ورود به صف نوبت"}
            <User className="h-4 w-4" />
          </Button>
        </form>
      ) : null}
    </div>
  );
}

const STEP_META: Record<Step, { title: string; hint: string; icon: React.ReactNode }> = {
  phone: {
    title: "ورود با شمارهٔ تلفن",
    hint: "نیازی به ثبت‌نام نیست؛ فقط شماره‌ات را بزن.",
    icon: <Phone className="h-5 w-5" />,
  },
  otp: {
    title: "کد تأیید",
    hint: "کد پیامک‌شده را در خانه‌های زیر بگذار.",
    icon: <MessageSquare className="h-5 w-5" />,
  },
  profile: {
    title: "اولین آشنایی",
    hint: "فقط یک بار؛ دفعات بعدی فقط پیامک.",
    icon: <User className="h-5 w-5" />,
  },
};

function StepHeader({ step }: { step: Step }) {
  const meta = STEP_META[step];
  const index = Object.keys(STEP_META).indexOf(step) + 1;

  return (
    <header className="flex items-start gap-3.5">
      <span
        aria-hidden="true"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sage text-sage-deep"
      >
        {meta.icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold text-muted">گام {toFa(index)} از {toFa(3)}</p>
        <h2 className="mt-0.5 text-lg font-extrabold text-ink sm:text-xl">{meta.title}</h2>
        <p className="mt-1 text-sm leading-7 text-muted">{meta.hint}</p>
      </div>
    </header>
  );
}
