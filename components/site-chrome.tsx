import { SiteHeader } from "@/components/site-header";

import { ScrollMotion } from "@/components/scroll-motion";
import { InteractionMotion } from "@/components/interaction-motion";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export function SiteChrome() {
  return (
    <>
      <SiteHeader />
      <WhatsAppFab />
      <ScrollMotion />
      <InteractionMotion />
    </>
  );
}
