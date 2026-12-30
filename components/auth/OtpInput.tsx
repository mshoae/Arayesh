"use client";

import { useRef, useState } from "react";
import { cn, toEnDigits } from "@/lib/utils";

const LENGTH = 6;

/**
 * ورودی کد یک‌بارمصرف شش‌رقمی.
 *
 * با تایپ هر رقم، فوکوس خودکار به خانهٔ بعد می‌رود؛ Backspace به خانهٔ قبل
 * برمی‌گردد و چسباندن (paste) یا پر شدن خودکار پیامکی کل کد را پخش می‌کند.
 * کاربر هرگز لازم نیست با موس روی خانهٔ بعدی کلیک کند.
 */
export function OtpInput({
  onChange,
  disabled = false,
  invalid = false,
  length = LENGTH,
}: {
  onChange: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  length?: number;
}) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  function commit(next: string[]) {
    setDigits(next);
    onChange(next.join(""));
  }

  function focusAt(index: number) {
    const clamped = Math.max(0, Math.min(length - 1, index));
    const node = refs.current[clamped];
    if (!node) return;
    node.focus();
    node.select();
  }

  function handleChange(index: number, raw: string) {
    const clean = toEnDigits(raw).replace(/\D/g, "");
    if (!clean) {
      const next = [...digits];
      next[index] = "";
      commit(next);
      return;
    }

    // اگر چند رقم با هم آمد (autofill موبایل / paste)، از همین خانه پخش می‌شود.
    const chars = clean.slice(0, length - index).split("");
    const next = [...digits];
    chars.forEach((char, offset) => {
      next[index + offset] = char;
    });
    commit(next);

    // حرکت خودکار به اولین خانهٔ خالیِ بعدی (یا همان خانهٔ آخر).
    const nextEmpty = next.findIndex((digit, position) => position > index && !digit);
    focusAt(nextEmpty === -1 ? index + chars.length : nextEmpty);
  }

  function handleKeyDown(index: number, event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...digits];
      if (next[index]) {
        next[index] = "";
        commit(next);
      } else if (index > 0) {
        next[index - 1] = "";
        commit(next);
        focusAt(index - 1);
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusAt(index - 1);
    } else if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusAt(index + 1);
    }
  }

  function handlePaste(index: number, event: React.ClipboardEvent<HTMLInputElement>) {
    const raw = toEnDigits(event.clipboardData.getData("text"))
      .replace(/\D/g, "")
      .slice(0, length - index);
    if (!raw) return;
    event.preventDefault();

    const next = [...digits];
    raw.split("").forEach((char, offset) => {
      next[index + offset] = char;
    });
    commit(next);
    focusAt(index + raw.length);
  }

  return (
    <div
      className="flex justify-center gap-2"
      dir="ltr"
      role="group"
      aria-label="کد تأیید شش رقمی"
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(node) => {
            refs.current[index] = node;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          disabled={disabled}
          value={digit}
          aria-label={`رقم ${index + 1} از ${length}`}
          aria-invalid={invalid || undefined}
          onFocus={(event) => event.target.select()}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          className={cn(
            "focus-ring h-14 w-12 rounded-2xl border bg-surface text-center text-xl font-black tabular-nums transition sm:h-16 sm:w-14 sm:text-2xl",
            invalid ? "border-danger text-danger" : "border-line text-ink",
          )}
        />
      ))}
    </div>
  );
}
