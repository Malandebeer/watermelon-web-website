"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { siteContent } from "@/data/site";

type PricingPlan = (typeof siteContent.cta.pricing)[number];
type PricingCtaLinkProps = { plan: PricingPlan; className?: string; children: ReactNode; };

export function PricingCtaLink({ plan, className, children }: PricingCtaLinkProps) {
  const [loading, setLoading] = useState(false);
  const startPayFast = async () => {
    if (!plan.external || loading) return;
    setLoading(true);
    try {
      const response = await fetch(plan.href, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan: plan.slug }) });
      const data = await response.json();
      if (!response.ok || !data.paymentUrl) throw new Error(data.error || "Could not start PayFast checkout");
      window.location.assign(data.paymentUrl);
    } catch (error) {
      setLoading(false);
      window.alert(error instanceof Error ? error.message : "Could not start PayFast checkout");
    }
  };
  return plan.external ? <button type="button" className={className} onClick={startPayFast} disabled={loading}>{loading ? "Starting…" : children}</button> : <Link className={className} href={plan.href}>{children}</Link>;
}
