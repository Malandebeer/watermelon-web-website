import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import { LinkButton } from "@/components/link-button";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { siteContent } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <MarketingPage>
      <PageHero
        overline="404"
        title="This page doesn't exist."
        description="The link may have moved, or the page was retired. Head back to the home page or get in touch if you were looking for something specific."
        actions={
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ pt: 1 }}>
            <LinkButton href="/" variant="contained" size="large">
              Back home
            </LinkButton>
            <LinkButton href={siteContent.contact.projectStartHref} variant="outlined" size="large">
              Start a project
            </LinkButton>
          </Stack>
        }
      />
    </MarketingPage>
  );
}
