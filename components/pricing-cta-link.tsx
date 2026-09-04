"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { siteContent } from "@/data/site";

type PricingPlan = (typeof siteContent.cta.pricing)[number];

type PricingCtaLinkProps = {
  plan: PricingPlan;
  className?: string;
  children: ReactNode;
};

function isExternalHref(href: string) {
  return (
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("http://") ||
    href.startsWith("https://")
  );
}

/** Plan CTA — mailto contact draft, or an in-app route. */
export function PricingCtaLink({ plan, className, children }: PricingCtaLinkProps) {
  if (plan.external || isExternalHref(plan.href)) {
    return (
      <a className={className} href={plan.href}>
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
