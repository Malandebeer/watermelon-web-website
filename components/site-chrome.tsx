import { SiteHeader } from "@/components/site-header";

import { ScrollMotion } from "@/components/scroll-motion";
import { InteractionMotion } from "@/components/interaction-motion";

export function SiteChrome() {
  return (
    <>
      <SiteHeader />
      <ScrollMotion />
      <InteractionMotion />
    </>
  );
}
