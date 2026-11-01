import type { Metadata } from "next";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { Button } from "@/components/ui/primitives";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Payment received",
  description:
    "Thanks for your Watermelon Web order. Payment confirmed. Next steps are on this page.",
  path: "/checkout/success",
  noIndex: true,
});

type SearchParams = Promise<{ plan?: string }>;

function planLabel(plan?: string) {
  if (plan === "new-website-build") return "your Watermelon Web monthly website plan";
  if (plan === "upgrade-existing-site") return "your existing-site upgrade";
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
        title="Payment received. Let’s build."
        description={`Thanks for purchasing ${productName}. Your payment went through PayFast; keep the receipt email for reference. I’ll be in touch within one business day with the first steps.`}
        actions={
          <>
            <Button href={siteContent.contact.emailHref} size="large">
              Email me
            </Button>
            <Button href="/" variant="secondary" size="large" icon={false}>
              Back to homepage
            </Button>
          </>
        }
      />
    </MarketingPage>
  );
}
