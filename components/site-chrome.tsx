"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export function SiteChrome() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <>
      <SiteHeader />
      <WhatsAppFloat />
    </>
  );
}
