import type { Metadata } from "next";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { Button } from "@/components/ui/primitives";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Enquiry received",
  description:
    "Thanks for sending the Watermelon Web project brief. I’ll reply in the coming days.",
  path: "/project-submitted",
  noIndex: true,
});

export default function ProjectSubmittedPage() {
  return (
    <MarketingPage>
      <PageHero
        overline="Enquiry received"
        title="Thanks. I'll be in touch."
        description="Your project brief has landed in my inbox, and you should get a confirmation email shortly. I’ll review the details and reply in the coming days. If anything is urgent, email is the fastest way to reach me."
        actions={
          <>
            <Button href="/" size="large" icon={false}>
              Back to site
            </Button>
            <Button href={siteContent.contact.emailHref} variant="secondary" size="large" onSlice>
              Email me
            </Button>
          </>
        }
      />
    </MarketingPage>
  );
}
