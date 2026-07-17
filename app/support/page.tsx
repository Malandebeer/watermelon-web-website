import type { Metadata } from "next";
import { headers } from "next/headers";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  FinalCta,
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { SupportForm } from "@/components/support-form";
import { createSeoMetadata } from "@/data/seo";
import { getCurrencyContext, SUPPORT_PRESETS_ZAR } from "@/lib/currency";
import { getPayfastConfig } from "@/lib/payfast";

const pageTitle = "Support Watermelon Web";
const pageDescription =
  "Buy me a coffee — choose any amount in your local currency and pay securely through PayFast.";
const pagePath = "/support";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default async function SupportPage({
  searchParams,
}: {
  searchParams?: Promise<{ cancelled?: string }>;
}) {
  const headerStore = await headers();
  const params = searchParams ? await searchParams : {};
  const currency = await getCurrencyContext(headerStore);
  const configured = getPayfastConfig().isConfigured;
  const cancelled = params.cancelled === "1";

  return (
    <MarketingPage>
      <PageHero
        overline="Support"
        title="If the work helped, you can support it."
        description="Optional, no strings. Pick an amount in your currency and PayFast handles the rest. Contributions keep the studio independent and the work sharp."
      />

      <PageSection narrow>
        {cancelled ? (
          <Box
            sx={{
              mb: 3,
              p: 2,
              borderRadius: 2,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Payment cancelled — no charge was made. You can try again whenever you like.
            </Typography>
          </Box>
        ) : null}

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={2.5}>
              <SectionHeading
                overline="Why support"
                title="One person, real shipping."
                description="Watermelon Web is a solo studio. Tips and contributions help fund tools, hosting experiments, and time to keep free content and open work useful."
              />
              <Stack spacing={1.5}>
                {[
                  "Any amount is welcome — you decide.",
                  "Currency follows your location automatically.",
                  "Checkout is secured by PayFast.",
                ].map((line) => (
                  <Typography key={line} variant="body2" color="text.secondary">
                    · {line}
                  </Typography>
                ))}
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <SupportForm
              currency={currency}
              presetsZar={SUPPORT_PRESETS_ZAR}
              configured={configured}
            />
          </Grid>
        </Grid>
      </PageSection>

      <FinalCta
        overline="Need a website instead?"
        title="Happy to build something for your business."
        secondaryHref="/pricing"
        secondaryLabel="See pricing"
      />
    </MarketingPage>
  );
}
