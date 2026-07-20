"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";

export function SiteChrome() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <>
      <SiteHeader />
    </>
  );
}
