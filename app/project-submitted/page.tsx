import type { Metadata } from "next";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { Button } from "@/components/ui/primitives";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Enquiry received",
  description:
    "Thanks for sending the Watermelon Web project brief. Reply within one business day.",
  path: "/project-submitted",
  noIndex: true,
});

export default function ProjectSubmittedPage() {
  return (
    <MarketingPage>
      <PageHero
        overline="Enquiry received"
        title="Thanks. I'll be in touch."
        description="Your project enquiry has landed. I'll review the details and reply within one business day. If anything is urgent, email is the fastest way to reach me."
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
