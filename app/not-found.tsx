import type { Metadata } from "next";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { siteContent } from "@/data/site";
import { Button } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <MarketingPage>
      <PageHero
        overline="404"
        title="This page doesn’t exist."
        description="The link may have moved, or the page was retired. Head home or start a project if you were looking for something specific."
        actions={
          <>
            <Button href="/" size="large" icon={false}>
              Back home
            </Button>
            <Button href={siteContent.contact.buyNowHref} variant="secondary" size="large" onSlice>
              {siteContent.contact.buyNowLabel}
            </Button>
          </>
        }
      />
    </MarketingPage>
  );
}
