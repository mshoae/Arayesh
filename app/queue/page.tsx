import type { Metadata } from "next";
import { GuestPanel } from "@/components/queue/GuestPanel";
import { requireServerRole } from "@/lib/auth";
import { getMyQueueView } from "@/lib/services/tickets";

export const metadata: Metadata = {
  title: "نوبت من",
  description: "روی صندلی نوبت بگیر و جایگاهت در صف را زنده ببین.",
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await requireServerRole("GUEST");
  const initial = await getMyQueueView(session.sub);

  return (
    <div>
      <header className="mb-6">
        <p className="text-sm font-bold text-clay">سلام {session.name} 👋</p>
        <h1 className="mt-2 text-2xl font-black leading-[1.4] text-ink sm:text-3xl">
          نوبت‌دهی حضوری
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-7 text-muted sm:text-base">
          صندلی‌ات را انتخاب کن، نوبت بگیر و منتظر بمان. جایگاهت در صف همین‌جا زنده به‌روز می‌شود.
        </p>
      </header>

      <GuestPanel initial={initial} />
    </div>
  );
}
