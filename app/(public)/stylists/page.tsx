import type { Metadata } from "next";
import Link from "next/link";
import { StylistCard } from "@/components/stylist/StylistCard";
import { ArrowLeft, Calendar } from "@/components/ui/icons";
import { listStylists } from "@/lib/services/stylists";

export const metadata: Metadata = {
  title: "اساتید",
  description: "استادهای باتجربهٔ آموزشگاه آرایش را بشناس و استاد مناسب مسیرت را انتخاب کن.",
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const stylists = await listStylists();

  return (
    <div>
      <header className="mb-8 max-w-2xl">
        <p className="text-sm font-bold text-clay">اساتید ما</p>
        <h1 className="mt-2 text-3xl font-black leading-[1.4] text-ink sm:text-4xl">
          استادهای آموزشگاه
        </h1>
        <p className="mt-3 text-base leading-8 text-muted">
          استادهای باتجربه را بشناس، تخصصشان را ببین و استاد مناسب مسیرت را برای تمرین انتخاب کن.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {stylists.map((stylist, index) => (
          <StylistCard key={stylist.id} s={stylist} accent={index === 0 ? "clay" : "sage"} />
        ))}
      </div>

      <div className="float-card mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-sage/70 px-6 py-6">
        <div>
          <p className="text-base font-extrabold text-ink">استادت را انتخاب کردی؟</p>
          <p className="mt-1 text-sm leading-7 text-ink-soft">سریع نوبت بگیر و منتظر نوبتت بمان.</p>
        </div>
        <Link
          href="/queue"
          className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full bg-pine px-6 text-sm font-bold text-paper shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-pine-deep"
        >
          <Calendar className="h-4 w-4" />
          گرفتن نوبت
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
