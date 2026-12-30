import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/placeholder";
import { Phone } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "تماس",
};

export default function Page() {
  return <PagePlaceholder title="تماس" icon={<Phone className="h-7 w-7" />} />;
}
