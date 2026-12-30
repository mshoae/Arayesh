import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/ui/placeholder";
import { Leaf } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "درباره ما",
};

export default function Page() {
  return <PagePlaceholder title="درباره ما" icon={<Leaf className="h-7 w-7" />} />;
}
