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

/** Keep the chosen plan when moving into the project brief. */
export function PricingCtaLink({
  plan,
  className,
  children,
}: PricingCtaLinkProps) {
  if (plan.external || isExternalHref(plan.href)) {
    return (
      <a className={className} href={plan.href}>
        {children}
      </a>
    );
  }

  const projectTypes: Record<string, string> = {
    "new-website-build": "new-website",
    "upgrade-existing-site": "upgrade",
    "custom-web-apps": "web-app",
  };
  const type = projectTypes[plan.slug];
  const href =
    plan.href === "/start-project" && type
      ? `${plan.href}?type=${type}`
      : plan.href;
  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}
