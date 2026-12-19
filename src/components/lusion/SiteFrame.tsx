"use client";

import { usePathname } from "next/navigation";
import { LusionNav } from "@/components/lusion/LusionNav";
import { PageTransitionProvider } from "@/components/lusion/PageTransition";
import { Preloader } from "@/components/lusion/Preloader";
import { ScrollProgress } from "@/components/lusion/ScrollProgress";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const home = pathname === "/";

  return (
    <PageTransitionProvider>
      {home ? <Preloader /> : null}
      <ScrollProgress />
      <LusionNav />
      {children}
    </PageTransitionProvider>
  );
}
