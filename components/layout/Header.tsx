"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./Brand";
import { ArrowLeft, Menu, X } from "@/components/ui/icons";

const nav = [
  { href: "/stylists", title: "اساتید" },
  { href: "/packages", title: "دوره‌ها" },
  { href: "/gallery", title: "گالری" },
  { href: "/about", title: "درباره ما" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-xl supports-[backdrop-filter]:bg-paper/70">
      <nav
        aria-label="ناوبری اصلی"
        className="mx-auto grid min-h-[4.25rem] max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2 sm:min-h-[4.5rem] sm:px-6 md:grid-cols-[auto_1fr_auto] lg:px-8"
      >
        <Link href="/" className="focus-ring flex w-fit min-w-0 items-center gap-2.5 rounded-2xl sm:gap-3" aria-label="آموزشگاه آرایش — صفحهٔ اصلی">
          <BrandMark />
          <span className="min-w-0 leading-tight">
            <span className="block text-[15px] font-extrabold text-ink sm:text-base">آموزشگاه آرایش</span>
            <span className="mt-0.5 hidden text-[11px] font-medium text-muted min-[380px]:block">آموزشگاه تخصصی زیبایی</span>
          </span>
        </Link>

        <ul className="hidden items-center justify-center gap-1 md:flex">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`focus-ring inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition duration-200 ease-soft ${
                    active ? "bg-pine text-paper shadow-soft" : "text-ink-soft hover:bg-pine/[0.06] hover:text-ink"
                  }`}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-1.5">
          <Link
            href="/login"
            className="focus-ring hidden min-h-11 items-center rounded-full px-4 text-sm font-semibold text-ink-soft transition hover:bg-pine/[0.06] hover:text-ink sm:inline-flex"
          >
            ورود
          </Link>
          <Link
            href="/queue"
            className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-pine px-3.5 text-sm font-bold text-paper shadow-soft transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-pine-deep active:translate-y-0 sm:px-5"
          >
            رزرو نوبت
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "بستن منوی ناوبری" : "باز کردن منوی ناوبری"}
            className="focus-ring inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-pine/30 hover:bg-paper md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div id="mobile-nav" hidden={!open} className="border-t border-line/70 bg-paper/95 md:hidden">
        <ul className="mx-auto grid max-w-7xl gap-1.5 px-4 py-4 sm:px-6">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`focus-ring flex min-h-12 items-center justify-between rounded-2xl px-4 text-sm font-bold transition ${
                    active ? "bg-pine text-paper shadow-soft" : "bg-surface text-ink-soft hover:bg-sage/60 hover:text-ink"
                  }`}
                >
                  {item.title}
                  <ArrowLeft className="h-4 w-4 opacity-60" />
                </Link>
              </li>
            );
          })}
          <li className="sm:hidden">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="focus-ring flex min-h-12 items-center justify-between rounded-2xl border border-line bg-surface px-4 text-sm font-bold text-ink-soft transition hover:bg-sage/60 hover:text-ink"
            >
              ورود
              <ArrowLeft className="h-4 w-4 opacity-60" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
