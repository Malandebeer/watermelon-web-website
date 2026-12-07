"use client";

import { useEffect } from "react";

/** Google Ads "WhatsApp click" conversion (Contact goal). */
const WHATSAPP_CONVERSION = "AW-18527748631/KSrTCNylgccdEJeE3IJF";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // The Google tag reads gtag commands as Arguments objects, not arrays.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
  void args;
}

/**
 * Reports clicks on any WhatsApp link (floating button, menu, page copy)
 * to Google Ads. One delegated listener covers links added later too.
 */
export function AdsConversions() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href*="wa.me"], a[href*="whatsapp.com"]');
      if (!link) return;
      gtag("event", "conversion", { send_to: WHATSAPP_CONVERSION });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
