import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "accent" | "sand" | "on-dark";
type ButtonSize = "sm" | "md" | "lg";

const buttonBase =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-bold transition duration-200 ease-soft focus-ring disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none disabled:hover:translate-y-0";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-pine text-paper shadow-soft hover:-translate-y-0.5 hover:bg-pine-deep active:translate-y-0",
  secondary: "bg-ink text-paper shadow-soft hover:-translate-y-0.5 hover:bg-pine-deep active:translate-y-0",
  accent: "bg-clay text-paper shadow-soft hover:-translate-y-0.5 hover:bg-clay-deep active:translate-y-0",
  sand: "bg-sand text-ink shadow-soft hover:-translate-y-0.5 hover:bg-sand-soft active:translate-y-0",
  outline: "border border-ink/15 bg-surface/80 text-ink hover:border-pine/35 hover:bg-surface",
  ghost: "text-ink-soft hover:bg-pine/[0.07] hover:text-ink",
  "on-dark": "border border-white/25 text-paper hover:bg-white/10",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-5 text-sm",
  lg: "min-h-[3.25rem] px-6 text-base sm:px-7",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = ({ className = "", variant = "primary", size = "md", type = "button", ...p }: ButtonProps) => (
  <button type={type} className={`${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`} {...p} />
);

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export const Input = ({ label, hint, error, className = "", id, ...p }: InputProps) => {
  const inputId = id ?? `field-${label.trim().replace(/[^\p{L}\p{N}]+/gu, "-")}`;
  return (
    <div className="grid gap-2">
      <label htmlFor={inputId} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        className={`min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-base text-ink transition placeholder:text-muted/70 focus-ring ${
          error ? "border-danger" : ""
        } ${className}`}
        {...p}
      />
      {hint && !error ? (
        <p id={`${inputId}-hint`} className="text-xs leading-6 text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="text-xs font-semibold leading-6 text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6 ${className}`}>{children}</div>
);

type BadgeTone = "clay" | "sage" | "sand" | "outline";

const badgeTones: Record<BadgeTone, string> = {
  clay: "bg-clay/10 text-clay-deep",
  sage: "bg-sage text-sage-deep",
  sand: "bg-sand-soft text-clay-deep",
  outline: "border border-line bg-surface text-ink-soft",
};

export const Badge = ({
  children,
  tone = "clay",
  className = "",
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) => (
  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold leading-6 ${badgeTones[tone]} ${className}`}>
    {children}
  </span>
);
