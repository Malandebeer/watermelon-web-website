import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import { LinkButton } from "@/components/link-button";
import { MarketingPage, PageHero } from "@/components/page-shell";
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
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ pt: 1 }}>
            <LinkButton href="/" variant="contained" size="large">
              Back to site
            </LinkButton>
            <LinkButton href={siteContent.contact.emailHref} external variant="outlined" size="large">
              Email me
            </LinkButton>
          </Stack>
        }
      />
    </MarketingPage>
  );
}
