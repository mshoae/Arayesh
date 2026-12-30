import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";
import type { StylistDto } from "@/lib/services/stylists";

export const StylistCard = ({
  s,
  accent = "clay",
}: {
  s: StylistDto;
  accent?: "clay" | "sage";
}) => {
  const avatar =
    accent === "clay"
      ? "bg-gradient-to-br from-clay to-clay-deep text-sand-soft"
      : "bg-gradient-to-br from-sage-deep to-pine text-sand";

  return (
    <Link
      href={`/stylists/${s.id}`}
      className="float-card focus-ring group flex flex-col gap-5 rounded-[1.75rem] border border-surface/90 bg-surface p-5 shadow-soft transition duration-300 ease-soft hover:-translate-y-1 hover:border-pine/20 hover:shadow-lift sm:flex-row sm:items-center sm:p-6"
    >
      <span
        aria-hidden="true"
        className={`relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-[1.5rem] text-3xl font-black ${avatar}`}
      >
        <span className="absolute -left-4 -top-4 h-12 w-12 rounded-full border border-current opacity-20" />
        <span className="absolute -bottom-5 -right-2 h-12 w-12 rounded-full bg-pine-deep/25" />
        <span className="relative">{s.displayName.slice(-1)}</span>
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-extrabold text-ink">{s.displayName}</span>
          <span className="rounded-full bg-paper px-3 py-1 text-xs font-bold leading-6 text-clay-deep">{s.specialty}</span>
        </span>
        <span className="mt-2 block text-sm leading-7 text-muted">{s.bio}</span>
        <span className="mt-3 flex items-center gap-2 text-xs font-semibold text-ink-soft">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
          {s.experienceYears} سال تجربهٔ حرفه‌ای
        </span>
      </span>

      <span
        aria-hidden="true"
        className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink-soft transition duration-200 group-hover:border-pine group-hover:bg-pine group-hover:text-paper sm:inline-flex"
      >
        <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-0.5" />
      </span>
    </Link>
  );
};
