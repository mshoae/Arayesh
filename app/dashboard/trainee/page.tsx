import { PagePlaceholder } from "@/components/ui/placeholder";
import { GraduationCap } from "@/components/ui/icons";
import { requireServerRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireServerRole("TRAINEE");
  return <PagePlaceholder title="پنل هنرجو" icon={<GraduationCap className="h-7 w-7" />} />;
}
