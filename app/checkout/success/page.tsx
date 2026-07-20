import type { Metadata } from "next";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import { polarProducts, type PolarProductSlug } from "@/lib/polar";
import styles from "@/app/studio.module.css";

export const metadata: Metadata = createSeoMetadata({
  title: "Payment received",
  description:
    "Thanks for your Watermelon Web order. Payment confirmed — next steps are on this page.",
  path: "/checkout/success",
  noIndex: true,
});

type SearchParams = Promise<{ plan?: string; checkout_id?: string }>;

function planLabel(plan?: string) {
  if (plan && plan in polarProducts) {
    return polarProducts[plan as PolarProductSlug].label;
  }
  return "your Watermelon Web package";
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const productName = planLabel(params.plan);

  return (
    <MarketingPage>
      <PageHero
        overline="Payment received"
        title="You're in. Let's build."
        description={`Thanks for purchasing ${productName}. Your payment went through Polar. I'll follow up within one business day with onboarding steps. Keep your receipt email for reference.`}
        actions={
          <>
            <Link
              className={`${styles.btn} ${styles.btnPrimary}`}
              href={siteContent.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp me <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className={`${styles.btn} ${styles.btnGhost}`} href="/">
              Back to site
            </Link>
          </>
        }
        pills={["Receipt by email", "Onboarding next", "Usually replies in 1 day"]}
      />
    </MarketingPage>
  );
}
