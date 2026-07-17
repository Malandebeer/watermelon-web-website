import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import {
  MarketingPage,
  PageHero,
  PageSection,
} from "@/components/page-shell";
import { LinkButton } from "@/components/link-button";
import { createSeoMetadata } from "@/data/seo";
import { siteContent } from "@/data/site";

const pageTitle = "Thank you";
const pageDescription = "Thanks for supporting Watermelon Web.";
const pagePath = "/support/thanks";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  noIndex: true,
});

export default async function SupportThanksPage({
  searchParams,
}: {
  searchParams?: Promise<{ ref?: string; status?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const ref = typeof params.ref === "string" ? params.ref : "";
  const isSuccess = params.status === "success" || Boolean(ref);

  return (
    <MarketingPage>
      <PageHero
        overline="Support"
        title={isSuccess ? "Payment complete — thank you." : "Thank you."}
        description={
          isSuccess
            ? "PayFast sent you back here after a successful checkout. Your contribution means a lot and helps keep the studio independent."
            : "If you just paid via PayFast, you are in the right place. Your contribution means a lot."
        }
      />

      <PageSection narrow>
        <Stack spacing={3} sx={{ alignItems: "flex-start", maxWidth: 560 }}>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "flex-start" }}>
            <CheckCircleOutlinedIcon sx={{ color: "#2f6f4e", mt: 0.25 }} aria-hidden />
            <Typography variant="body1" color="text.secondary">
              {isSuccess
                ? "You should also receive a confirmation email from PayFast if you entered an email at checkout. Bank settlements can take a short while to show on statements."
                : "If PayFast still needs a moment to confirm, that is normal — their receipt email is the source of truth for the transaction."}
            </Typography>
          </Stack>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}
          >
            <FavoriteIcon sx={{ color: "#F17969", fontSize: 20 }} aria-hidden />
            Truly appreciated — back to making clean websites.
          </Typography>

          {ref ? (
            <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace" }}>
              Reference: {ref}
            </Typography>
          ) : null}

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <LinkButton href="/" variant="contained" size="large">
              Back home
            </LinkButton>
            <LinkButton
              href={siteContent.contact.projectStartHref}
              variant="outlined"
              size="large"
            >
              Start a project
            </LinkButton>
            <LinkButton href="/support" variant="text" size="large">
              Support again
            </LinkButton>
          </Stack>
        </Stack>
      </PageSection>
    </MarketingPage>
  );
}
