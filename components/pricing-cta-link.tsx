"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { PolarEmbedCheckout } from "@polar-sh/checkout/embed";
import type { siteContent } from "@/data/site";

type PricingPlan = (typeof siteContent.cta.pricing)[number];

type PricingCtaLinkProps = {
  plan: PricingPlan;
  className?: string;
  children: ReactNode;
};

/**
 * Bundle CTA — Polar embedded checkout when a checkout URL is configured.
 * Uses data-polar-checkout (dark theme) matching Polar's embed snippet.
 */
export function PricingCtaLink({ plan, className, children }: PricingCtaLinkProps) {
  useEffect(() => {
    if (!plan.external) return;
    PolarEmbedCheckout.init();
  }, [plan.external]);

  if (plan.external) {
    return (
      <a
        className={className}
        href={plan.href}
        data-polar-checkout
        data-polar-checkout-theme="light"
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={plan.href}>
      {children}
    </Link>
  );
}
