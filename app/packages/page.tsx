import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { ArrowLeft, Calendar, Info, Palette, Scissors, Wand } from "@/components/ui/icons";
import { programs, type ProgramIcon } from "@/lib/content";

export const metadata: Metadata = {
  title: "دوره‌ها",
  description: "مسیرهای یادگیری آموزشگاه آرایش؛ کوتاهی و استایل، رنگ و لایت، میکاپ و گریم.",
};

const icons: Record<ProgramIcon, typeof Scissors> = {
  scissors: Scissors,
  palette: Palette,
  wand: Wand,
};

const tone = {
  sage: { tile: "bg-sage text-sage-deep", meta: "text-sage-deep" },
  plum: { tile: "bg-plum-soft text-plum", meta: "text-plum" },
} as const;

export default function Page() {
  return (
    <div>
      <header className="max-w-2xl">
        <p className="text-sm font-bold text-clay">دوره‌ها</p>
        <h1 className="mt-2 text-3xl font-black leading-[1.4] text-ink sm:text-4xl">دوره‌ها</h1>
        <p className="mt-3 text-base leading-8 text-muted">
          سه مسیر اصلی یادگیری در آموزشگاه آرایش؛ صفحهٔ کامل هر دوره به‌زودی تکمیل می‌شود.
        </p>
      </header>

      <div
        role="note"
        className="float-card mt-6 flex items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 shadow-soft"
      >
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
        <p className="text-sm leading-7 text-ink-soft">
          جزئیات کامل دوره‌ها و برنامهٔ کلاس‌ها در حال ساخت است.
        </p>
      </div>

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {programs.map((program) => {
          const Icon = icons[program.icon];
          const styles = tone[program.tone];
          return (
            <li
              key={program.number}
              className="float-card flex flex-col rounded-[1.75rem] border border-line bg-surface p-6 shadow-soft transition duration-300 ease-soft hover:-translate-y-1 hover:border-pine/20 hover:shadow-lift sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden="true"
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-[1.15rem] ${styles.tile}`}
                >
                  <Icon className="h-7 w-7" />
                </span>
                <span className={`text-sm font-bold tracking-[.2em] ${styles.meta}`}>{program.number}</span>
              </div>

              <h2 className="mt-6 text-xl font-extrabold text-ink">{program.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-7 text-muted">{program.detail}</p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-line/80 pt-4">
                <Badge tone="sand">جزئیات به‌زودی</Badge>
              </div>
            </li>
          );
        })}
      </ul>

      <section
        aria-labelledby="packages-cta-title"
        className="float-card texture-grain relative isolate mt-8 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[2rem] bg-pine-deep px-6 py-8 text-paper shadow-soft sm:flex-row sm:items-center sm:px-9"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-clay/25 blur-2xl"
        />
        <div className="relative z-10">
          <h2 id="packages-cta-title" className="text-2xl font-extrabold text-surface">
            می‌خواهی همین حالا تمرین را شروع کنی؟
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-7 text-paper/80">
            استاد و زمان تمرینت را انتخاب کن و اولین جلسه‌ات را رزرو کن.
          </p>
        </div>
        <Link
          href="/queue"
          className="focus-ring-dark relative z-10 inline-flex min-h-[3.25rem] shrink-0 items-center gap-2.5 rounded-full bg-sand px-7 text-base font-extrabold text-pine-deep shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-sand-soft active:translate-y-0"
        >
          <Calendar className="h-5 w-5" />
          رزرو تمرین
          <ArrowLeft className="h-5 w-5" />
        </Link>
      </section>
    </div>
  );
}
