import Link from "next/link";
import { ArrowLeft, Compass } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="float-card relative isolate mx-auto flex max-w-2xl flex-col items-center overflow-hidden rounded-[2.25rem] border border-line bg-surface px-6 py-16 text-center shadow-soft sm:py-24">
      <div aria-hidden="true" className="ring-pattern absolute inset-x-0 top-0 h-32 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <span className="relative z-10 grid h-20 w-20 place-items-center rounded-[1.6rem] bg-clay text-surface shadow-soft">
        <Compass className="h-9 w-9" />
      </span>
      <p className="relative z-10 mt-6 text-sm font-bold text-clay">خطای ۴۰۴</p>
      <h1 className="relative z-10 mt-2 text-3xl font-black leading-[1.4] sm:text-5xl">این صفحه پیدا نشد</h1>
      <p className="relative z-10 mt-4 max-w-md text-base leading-8 text-muted">
        ممکن است نشانی را اشتباه وارد کرده باشی یا این صفحه جابه‌جا شده باشد.
      </p>
      <Link
        href="/"
        className="focus-ring relative z-10 mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-pine px-6 text-sm font-bold text-paper shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-pine-deep"
      >
        بازگشت به صفحهٔ اصلی
        <ArrowLeft className="h-4 w-4" />
      </Link>
    </section>
  );
}
