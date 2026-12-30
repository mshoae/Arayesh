import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { panelFor } from "@/lib/panels";
import { GuestLoginFlow } from "@/components/auth/GuestLoginFlow";
import { AdminLoginForm } from "@/components/auth/AdminLoginForm";
import { Ticket } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "ورود و گرفتن نوبت",
  description: "با شمارهٔ تلفنت وارد شو، روی صندلی نوبت بگیر و منتظر بمان.",
};

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ admin?: string; next?: string }>;
}) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  const showAdmin = params.admin === "1";

  // اگر کاربر از قبل وارد شده، مستقیم به پنلش می‌رود.
  const session = await getSession();
  if (session) redirect(next || panelFor(session.role));

  return (
    <div className="mx-auto w-full max-w-xl">
      <header className="mb-6 text-center">
        <span
          aria-hidden="true"
          className="mx-auto grid h-14 w-14 place-items-center rounded-[1.3rem] bg-pine text-sand shadow-soft"
        >
          <Ticket className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-2xl font-black leading-[1.4] text-ink sm:text-3xl">
          سامانهٔ نوبت‌دهی
        </h1>
        <p className="mt-2 text-sm leading-7 text-muted sm:text-base">
          شماره‌ات را بزن و روی صندلی نوبت بگیر. نیازی به ثبت‌نام نیست.
        </p>
      </header>

      <GuestLoginFlow next={next} />

      <div className="mt-6 text-center">
        {showAdmin ? (
          <AdminLoginForm next={next} />
        ) : (
          <Link
            href="/login?admin=1"
            className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold text-muted transition hover:text-ink"
          >
            ورود مدیر
          </Link>
        )}
      </div>
    </div>
  );
}
