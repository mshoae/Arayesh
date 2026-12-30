import type { Metadata } from "next";
import { QueueBoard } from "@/components/admin/QueueBoard";
import { StationsManager } from "@/components/admin/StationsManager";
import { requireServerRole } from "@/lib/auth";
import { getQueueSnapshot } from "@/lib/services/tickets";

export const metadata: Metadata = {
  title: "پنل مدیر",
  description: "صف صندلی‌ها را زنده ببین، نوبت بعدی را صدا بزن و صندلی‌ها را مدیریت کن.",
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await requireServerRole("ADMIN");
  const snapshot = await getQueueSnapshot();

  return (
    <div className="grid gap-6">
      <header>
        <p className="text-sm font-bold text-clay">خوش آمدی {session.name}</p>
        <h1 className="mt-2 text-2xl font-black leading-[1.4] text-ink sm:text-3xl">تابلوی نوبت‌ها</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          وضعیت همهٔ صندلی‌ها به‌صورت زنده این‌جاست. نفر بعدی را صدا بزن، خدمت را تمام کن یا نوبت را لغو کن.
        </p>
      </header>

      <QueueBoard initial={snapshot} />
      <StationsManager />
    </div>
  );
}
