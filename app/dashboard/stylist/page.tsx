import { PagePlaceholder } from "@/components/ui/placeholder";
import { Scissors } from "@/components/ui/icons";
import { requireServerRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireServerRole("STYLIST");
  return <PagePlaceholder title="پنل استاد" icon={<Scissors className="h-7 w-7" />} />;
}
