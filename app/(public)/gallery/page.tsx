import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/placeholder";
import { Palette } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "گالری",
};

export default function Page() {
  return <PagePlaceholder title="گالری" icon={<Palette className="h-7 w-7" />} />;
}
