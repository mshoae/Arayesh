import Link from "next/link";
import { listStylists } from "@/lib/services/stylists";
import { programs, steps, valueStrip, type ProgramIcon } from "@/lib/content";
import { StylistCard } from "@/components/stylist/StylistCard";
import { HeroArt } from "@/components/home/HeroArt";
import {
  ArrowLeft,
  Palette,
  Scissors,
  Sparkle,
  User,
  Wand,
} from "@/components/ui/icons";

const programIcons: Record<ProgramIcon, typeof Scissors> = {
  scissors: Scissors,
  palette: Palette,
  wand: Wand,
};

const smallProgramTone = {
  sage: { tile: "bg-sage text-sage-deep", meta: "text-sage-deep" },
  plum: { tile: "bg-plum-soft text-plum", meta: "text-plum" },
} as const;

export const dynamic = "force-dynamic";

export default async function Home() {
  const [featuredProgram, ...otherPrograms] = programs;
  const stylists = await listStylists();

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-title"
        className="texture-grain relative isolate overflow-hidden rounded-[2.25rem] bg-pine-deep text-paper shadow-lift sm:rounded-[2.75rem]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(58rem_38rem_at_88%_-12%,rgb(46_82_70/0.8),transparent_62%),radial-gradient(42rem_30rem_at_-6%_104%,rgb(168_74_38/0.34),transparent_64%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-28 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border border-sand/10"
        />

        <div className="relative z-10 grid items-center gap-12 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-14 lg:py-16">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-sand sm:text-base">
              <Sparkle className="h-5 w-5 shrink-0" />
              جایی برای رشد هنرمندهای زیبایی
            </p>

            <h1
              id="hero-title"
              className="mt-5 text-[2.5rem] font-black leading-[1.4] tracking-tight text-surface sm:text-[3.4rem] sm:leading-[1.3] lg:text-[4rem] lg:leading-[1.28]"
            >
              هنرِ زیبایی را
              <span className="block text-sand">حرفه‌ای زندگی کن.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-paper/80 sm:text-lg sm:leading-9">
              یادگیری فقط با دیدن اتفاق نمی‌افتد. اینجا زیر نظر استادهای باتجربه تمرین کن، تجربه بساز و
              قدم‌به‌قدم به مسیر حرفه‌ای خودت نزدیک شو.
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center">
              <Link
                href="/queue"
                className="focus-ring-dark inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-sand px-7 text-base font-extrabold text-pine-deep shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-sand-soft active:translate-y-0"
              >
                شروع رزرو
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <Link
                href="/packages"
                className="focus-ring-dark inline-flex min-h-[3.25rem] items-center justify-center rounded-full border border-paper/25 px-7 text-base font-semibold text-paper transition duration-200 ease-soft hover:border-paper/40 hover:bg-paper/10"
              >
                دیدن دوره‌ها
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-paper/75">
              <li className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sand" />
                تمرین واقعی و هدفمند
              </li>
              <li className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sand" />
                همراهی استاد تا نتیجه
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[24rem] sm:max-w-[27rem] lg:max-w-[28rem] lg:justify-self-end">
            <div className="float-card texture-grain relative aspect-[5/5.2] overflow-hidden rounded-[2rem] border border-paper/15 bg-clay shadow-lift">
              <HeroArt className="absolute inset-0 h-full w-full" />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-pine-deep via-pine-deep/75 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-7">
                <p className="text-[11px] font-semibold tracking-[.2em] text-sand" dir="ltr">
                  YOUR NEXT CHAPTER
                </p>
                <p className="mt-1.5 text-2xl font-extrabold text-surface">از علاقه تا مهارت</p>
              </div>

              <div className="float-card absolute left-4 top-4 z-10 rounded-2xl border border-paper/15 bg-pine-deep/85 p-3.5 shadow-soft backdrop-blur-md [animation-delay:-3.2s] sm:left-5 sm:top-5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-pine-deep"
                  >
                    <Sparkle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-surface">یادگیری کنار استاد</p>
                    <p className="mt-0.5 text-xs text-paper/70">تمرین، بازخورد، پیشرفت</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="float-card relative z-20 mt-4 flex items-center justify-between gap-4 rounded-2xl border border-sand/25 bg-pine px-5 py-4 shadow-soft sm:mr-4">
              <div>
                <p className="text-xs text-paper/75">هر قدم، یک مهارت تازه</p>
                <p className="mt-0.5 text-base font-extrabold text-sand">مسیر خودت را بساز</p>
              </div>
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand/15 text-sand"
              >
                <ArrowLeft className="h-5 w-5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Value strip ──────────────────────────────────────── */}
      <section
        aria-label="چرا آموزشگاه آرایش"
        className="relative z-10 mx-auto mt-5 grid max-w-5xl grid-cols-2 gap-2 rounded-[1.75rem] border border-line bg-surface p-2.5 shadow-soft sm:grid-cols-4 sm:p-3"
      >
        {valueStrip.map((item) => (
          <div key={item.title} className="float-card rounded-2xl bg-paper/70 px-3 py-4 text-center">
            <p className="text-base font-extrabold text-ink">{item.title}</p>
            <p className="mt-1 text-xs leading-6 text-muted sm:text-sm">{item.detail}</p>
          </div>
        ))}
      </section>

      {/* ── Programs ─────────────────────────────────────────── */}
      <section aria-labelledby="programs-title" className="mt-20 sm:mt-24">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-clay">مسیرهای یادگیری</p>
            <h2
              id="programs-title"
              className="mt-2 text-3xl font-extrabold leading-[1.4] text-ink sm:text-4xl"
            >
              استعدادت را به تخصص تبدیل کن
            </h2>
            <p className="mt-3 text-base leading-8 text-muted">
              با مسیرهای آموزشی کاربردی شروع کن و مهارت‌هایی بساز که در دنیای واقعی به کارت می‌آیند.
            </p>
          </div>
          <Link
            href="/packages"
            className="focus-ring group inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-bold text-pine transition hover:text-clay"
          >
            همه دوره‌ها
            <ArrowLeft className="h-4 w-4 transition duration-200 group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Link
            href="/packages"
            className="float-card focus-ring-dark texture-grain group relative isolate flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-pine-deep p-7 text-paper shadow-soft transition duration-300 ease-soft hover:-translate-y-1 hover:shadow-lift sm:p-9 md:col-span-2 lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute -left-16 -top-20 h-64 w-64 rounded-full border border-sand/15"
            />
            <div
              aria-hidden="true"
              className="absolute -left-6 -top-10 h-44 w-44 rounded-full border border-sand/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-clay/25 blur-2xl"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className="grid h-16 w-16 place-items-center rounded-[1.3rem] bg-sand text-pine-deep shadow-soft"
              >
                {(() => {
                  const Icon = programIcons[featuredProgram.icon];
                  return <Icon className="h-8 w-8" />;
                })()}
              </span>
              <span className="text-sm font-bold tracking-[.2em] text-sand/70">
                {featuredProgram.number}
              </span>
            </div>

            <div className="relative z-10 mt-10">
              <h3 className="text-2xl font-extrabold text-surface sm:text-3xl">
                {featuredProgram.name}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-paper/80 sm:text-base sm:leading-8">
                {featuredProgram.detail}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-sand">
                آشنایی با دوره
                <ArrowLeft className="h-4 w-4 transition duration-200 group-hover:-translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="grid gap-4 sm:grid-cols-2 md:col-span-2 lg:col-span-6 lg:grid-cols-1">
            {otherPrograms.map((program) => {
              const Icon = programIcons[program.icon];
              const tone = smallProgramTone[program.tone];
              return (
                <Link
                  href="/packages"
                  key={program.number}
                  className="float-card focus-ring group flex flex-1 flex-col justify-between gap-5 rounded-[2rem] border border-line bg-surface p-6 shadow-soft transition duration-300 ease-soft hover:-translate-y-1 hover:border-pine/25 hover:shadow-lift sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-[1.15rem] ${tone.tile}`}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className={`text-sm font-bold tracking-[.2em] ${tone.meta}`}>
                      {program.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-ink">{program.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{program.detail}</p>
                    <span className={`mt-4 inline-flex items-center gap-2 text-sm font-bold ${tone.meta}`}>
                      آشنایی با دوره
                      <ArrowLeft className="h-4 w-4 transition duration-200 group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Stylists ─────────────────────────────────────────── */}
      <section
        aria-labelledby="stylists-title"
        className="mt-20 rounded-[2.25rem] bg-sage/70 px-5 py-12 sm:mt-24 sm:px-10 sm:py-14 lg:px-14"
      >
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-bold text-clay">اساتید ما</p>
          <h2
            id="stylists-title"
            className="mt-2 text-3xl font-extrabold leading-[1.4] text-ink sm:text-4xl"
          >
            از تجربهٔ آدم‌های حرفه‌ای یاد بگیر
          </h2>
          <p className="mt-3 text-base leading-8 text-ink-soft">
            استادهایی که مسیر یادگیری را با تجربه، دقت و بازخورد واقعی برایت روشن‌تر می‌کنند.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {stylists.map((stylist, index) => (
            <StylistCard key={stylist.id} s={stylist} accent={index === 0 ? "clay" : "sage"} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/stylists"
            className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full border border-pine/25 bg-surface px-6 text-sm font-bold text-pine shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:border-pine/45"
          >
            دیدن همهٔ استادها
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── مدل مویی ─────────────────────────────────────────── */}
      <section
        id="hair-model"
        aria-labelledby="hair-model-title"
        className="mt-20 scroll-mt-28 sm:mt-24"
      >
        <div className="float-card grid overflow-hidden rounded-[2.25rem] border border-line bg-surface shadow-soft lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="text-sm font-bold text-clay">همراهی در تمرین</p>
            <h2
              id="hair-model-title"
              className="mt-2 text-3xl font-extrabold leading-[1.4] text-ink sm:text-4xl"
            >
              مدل مویی
            </h2>
            <p className="mt-4 text-lg font-bold leading-8 text-ink sm:text-xl">
              مهمان صندلی تمرین هنرجوها باش.
            </p>
            <p className="mt-3 max-w-xl text-base leading-8 text-ink-soft">
              بخش مهمی از یادگیری در سالن، کنار صندلی و با تمرین واقعی اتفاق می‌افتد. اگر دوست داری
              به‌عنوان مدل مویی در جلسه‌های تمرین همراه هنرجوها و استادها باشی، از پنل مدل مویی وارد شو
              و مسیر دعوت را دنبال کن.
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center">
              <Link
                href="/queue"
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-pine px-6 text-sm font-extrabold text-paper shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-pine-deep active:translate-y-0"
              >
                <User className="h-4 w-4" />
                ورود به پنل مدل مویی
              </Link>
              <Link
                href="/contact"
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-bold text-ink transition duration-200 ease-soft hover:border-pine/30 hover:bg-paper"
              >
                پرسش‌هایت را بپرس
              </Link>
            </div>
          </div>

          <div className="texture-grain relative isolate flex items-center justify-center overflow-hidden bg-pine px-8 py-12 text-paper lg:min-h-[22rem]">
            <div
              aria-hidden="true"
              className="ring-pattern absolute inset-0 opacity-20 mix-blend-soft-light"
            />
            <div
              aria-hidden="true"
              className="absolute -left-14 -top-16 h-56 w-56 rounded-full border border-sand/15"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-clay/25 blur-2xl"
            />

            <div className="relative z-10 text-center">
              <span
                aria-hidden="true"
                className="mx-auto grid h-20 w-20 place-items-center rounded-[1.7rem] border border-sand/30 bg-pine-deep/60 text-sand shadow-soft"
              >
                <User className="h-9 w-9" />
              </span>
              <p className="mt-5 text-lg font-extrabold text-surface">مسیر یادگیری با تمرین کامل می‌شود</p>
              <p className="mt-2 text-sm leading-7 text-paper/75">مدل مویی، همراه مسیر هنرجوها</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Steps ────────────────────────────────────────────── */}
      <section
        aria-labelledby="steps-title"
        className="mt-20 grid gap-10 sm:mt-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
      >
        <div>
          <p className="text-sm font-bold text-clay">شروع ساده است</p>
          <h2
            id="steps-title"
            className="mt-2 text-3xl font-extrabold leading-[1.45] text-ink sm:text-4xl"
          >
            سه قدم تا اولین تجربهٔ حرفه‌ای تو
          </h2>
          <p className="mt-4 text-base leading-8 text-muted">
            همه‌چیز را برای یک شروع راحت آماده کرده‌ایم؛ تو فقط مسیر مورد علاقه‌ات را انتخاب کن.
          </p>
          <Link
            href="/queue"
            className="focus-ring mt-7 inline-flex min-h-[3.25rem] items-center gap-2.5 rounded-full bg-pine px-7 text-base font-extrabold text-paper shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-pine-deep active:translate-y-0"
          >
            رزرو اولین جلسه
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>

        <ol className="grid content-start gap-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="float-card flex gap-4 rounded-[1.75rem] border border-line bg-surface p-5 shadow-soft transition duration-200 ease-soft hover:border-pine/20 sm:gap-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage text-lg font-black text-sage-deep"
              >
                {step.number}
              </span>
              <div>
                <h3 className="text-base font-extrabold text-ink sm:text-lg">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section
        aria-labelledby="cta-title"
        className="texture-grain relative isolate mt-20 overflow-hidden rounded-[2.25rem] bg-clay px-6 py-12 text-center text-paper shadow-lift sm:mt-24 sm:rounded-[2.75rem] sm:px-10 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-paper/15"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-14 h-56 w-56 rounded-full border border-paper/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-16 h-80 w-80 rounded-full border border-paper/10"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
          <span
            aria-hidden="true"
            className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-clay-deep shadow-soft"
          >
            <Sparkle className="h-6 w-6" />
          </span>
          <h2
            id="cta-title"
            className="mt-5 text-3xl font-extrabold leading-[1.4] text-surface sm:text-4xl"
          >
            آماده‌ای مهارت بعدی‌ات را بسازی؟
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-paper/90">
            استاد مورد علاقه‌ات را پیدا کن و اولین زمان تمرینت را همین امروز رزرو کن.
          </p>
          <Link
            href="/queue"
            className="focus-ring-clay mt-8 inline-flex min-h-[3.25rem] items-center gap-2.5 rounded-full bg-sand px-7 text-base font-extrabold text-pine-deep shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-sand-soft active:translate-y-0"
          >
            رزرو صندلی تمرین
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
