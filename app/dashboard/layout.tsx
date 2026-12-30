import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[15rem_minmax(0,1fr)] md:items-start">
      <Sidebar />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
