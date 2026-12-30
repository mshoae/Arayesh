import Link from "next/link";
import { BrandMark } from "./Brand";
import { ArrowLeft } from "@/components/ui/icons";

const quickLinks = [
  { href: "/stylists", label: "استادها" },
  { href: "/packages", label: "دوره‌ها" },
  { href: "/gallery", label: "گالری" },
  { href: "/#hair-model", label: "مدل مویی" },
];

const contactLinks = [
  { href: "/about", label: "درباره آموزشگاه" },
  { href: "/contact", label: "تماس با ما" },
  { href: "/queue", label: "گرفتن نوبت حضوری" },
];

export function Footer() {
  return (
    <footer className="texture-grain relative isolate mt-20 overflow-hidden bg-pine-deep text-paper/75">
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-32 h-80 w-80 rounded-full border border-sand/10"
      />
      <div
        aria-hidden="true"
        className="absolute -left-10 -top-20 h-52 w-52 rounded-full border border-sand/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-[-6rem] h-72 w-72 rounded-full bg-clay/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-12 lg:px-8">
        <div>
          <Link href="/" className="focus-ring-dark inline-flex min-h-11 items-center gap-3 rounded-2xl">
            <BrandMark tone="dark" className="h-12 w-12" />
            <span className="text-lg font-extrabold text-surface">آموزشگاه آرایش</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-8 text-paper/70">
            فضایی برای یادگیری، تمرین و رشد در دنیای زیبایی؛ با همراهی استادهایی که مسیر را می‌شناسند.
          </p>
        </div>

        <nav aria-labelledby="footer-quick-title">
          <h2 id="footer-quick-title" className="text-sm font-extrabold text-sand">
            دسترسی سریع
          </h2>
          <ul className="mt-4 grid gap-1">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="focus-ring-dark group inline-flex min-h-10 items-center gap-2 rounded-lg text-sm text-paper/75 transition hover:text-surface"
                >
                  <ArrowLeft className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title" className="text-sm font-extrabold text-sand">
            با ما در ارتباط باش
          </h2>
          <ul className="mt-4 grid gap-1">
            {contactLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="focus-ring-dark group inline-flex min-h-10 items-center gap-2 rounded-lg text-sm text-paper/75 transition hover:text-surface"
                >
                  <ArrowLeft className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="relative z-10 border-t border-white/10 px-4 py-5 text-center text-xs leading-6 text-paper/60">
        © آموزشگاه آرایش — مسیر حرفه‌ای تو از همین‌جا شروع می‌شود.
      </div>
    </footer>
  );
}
