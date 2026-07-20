"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";

// WhatsApp contact removed entirely - no phone numbers or float buttons on any page including /start-project
export function SiteChrome() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <>
      <SiteHeader />
    </>
  );
}
