import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Home } from "./icons";

export function PagePlaceholder({
  title,
  description = "در حال ساخت.",
  icon,
  actions,
}: {
  title: string;
  description?: string;
  icon: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="float-card relative isolate mx-auto max-w-2xl overflow-hidden rounded-[2.25rem] border border-line bg-surface px-6 py-14 text-center shadow-soft sm:px-12 sm:py-20">
      <div
        aria-hidden="true"
        className="ring-pattern absolute inset-x-0 top-0 h-36 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div aria-hidden="true" className="absolute -right-20 -top-24 h-60 w-60 rounded-full border border-line" />
      <div aria-hidden="true" className="absolute -left-16 -bottom-24 h-52 w-52 rounded-full bg-sage/50" />

      <span
        aria-hidden="true"
        className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-[1.4rem] bg-sage text-sage-deep shadow-soft"
      >
        {icon}
      </span>
      <h1 className="relative z-10 mt-6 text-3xl font-black leading-[1.4] sm:text-4xl">{title}</h1>
      <p className="relative z-10 mt-3 text-base text-muted">{description}</p>

      <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-3">
        {actions ?? (
          <>
            <Link
              href="/"
              className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full bg-pine px-6 text-sm font-bold text-paper shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-pine-deep"
            >
              <Home className="h-4 w-4" />
              بازگشت به صفحهٔ اصلی
            </Link>
            <Link
              href="/queue"
              className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-bold text-ink transition duration-200 ease-soft hover:border-pine/30 hover:bg-paper"
            >
              رزرو تمرین
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
