import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Check, Users } from "@/components/ui/icons";
import { getStylist } from "@/lib/services/stylists";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const stylist = await getStylist(id);
  return {
    title: stylist ? stylist.displayName : "استاد پیدا نشد",
    description: stylist?.bio,
  };
}

export const dynamic = "force-dynamic";

export default async function Page({ params }: Props) {
  const { id } = await params;
  const stylist = await getStylist(id);
  if (!stylist) notFound();

  const avatar =
    stylist.experienceYears % 2 === 0
      ? "bg-gradient-to-br from-clay to-clay-deep text-sand-soft"
      : "bg-gradient-to-br from-sage-deep to-pine text-sand";

  return (
    <div className="mx-auto max-w-4xl">
      <article className="float-card texture-grain relative isolate overflow-hidden rounded-[2.25rem] border border-line bg-surface p-6 shadow-soft sm:p-10">
        <div
          aria-hidden="true"
          className="absolute -left-24 -top-28 h-72 w-72 rounded-full border border-line/70"
        />
        <div
          aria-hidden="true"
          className="absolute -left-10 -top-14 h-44 w-44 rounded-full bg-sage/50"
        />

        <div className="relative z-10 flex flex-col gap-7 sm:flex-row sm:items-start">
          <span
            aria-hidden="true"
            className={`relative grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-[1.8rem] text-4xl font-black shadow-soft sm:h-28 sm:w-28 ${avatar}`}
          >
            <span className="absolute -left-5 -top-5 h-16 w-16 rounded-full border border-current opacity-20" />
            <span className="absolute -bottom-6 -right-3 h-16 w-16 rounded-full bg-pine-deep/25" />
            <span className="relative">{stylist.displayName.slice(-1)}</span>
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-clay">پروفایل استاد</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-black leading-[1.4] text-ink sm:text-4xl">
                {stylist.displayName}
              </h1>
              <span className="inline-flex items-center rounded-full bg-clay/10 px-3 py-1 text-xs font-bold leading-6 text-clay-deep">
                {stylist.specialty}
              </span>
            </div>

            <p className="mt-4 text-base leading-8 text-ink-soft">{stylist.bio}</p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-bold leading-6 text-ink-soft">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                {stylist.experienceYears} سال سابقه
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-bold leading-6 text-ink-soft">
                <Check className="h-3.5 w-3.5 text-sage-deep" />
                تمرین زیر نظر استاد
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-8 flex flex-col gap-3 border-t border-line pt-7 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center">
          <Link
            href="/queue"
            className="focus-ring inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-pine px-7 text-base font-extrabold text-paper shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-pine-deep active:translate-y-0"
          >
            <Calendar className="h-5 w-5" />
            گرفتن نوبت
          </Link>
          <Link
            href="/stylists"
            className="focus-ring inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-bold text-ink transition duration-200 ease-soft hover:border-pine/30 hover:bg-paper"
          >
            <Users className="h-4 w-4" />
            دیدن همهٔ استادها
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}
