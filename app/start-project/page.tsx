import type { Metadata } from "next";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { LinkButton } from "@/components/link-button";
import { JsonLd } from "@/components/json-ld";
import { MarketingPage, PageHero, PageSection } from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";

const pageTitle = "Start a 2-Minute Website Project Brief";
const pageDescription =
  "Take two minutes to share your website or web app brief and get a clear next step from Watermelon Web within one business day.";
const pagePath = "/start-project";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const nextSteps = [
  "Share your business goals, pages, and timeline.",
  "Get a direct response with the clearest next step.",
  "Kick off with scope, timeline, and delivery plan.",
];

const fitChecks = [
  "Best for small businesses that want a premium first impression.",
  "Website builds, upgrades, and custom web apps.",
  "Direct collaboration with one person from discovery to launch.",
];

export default function StartProjectPage() {
  return (
    <MarketingPage>
      <PageHero
        overline="Start your 2-minute brief"
        title="A clear next step starts here."
        description="Tell me what you need, where you are now, and what a better website needs to do. I’ll reply within one business day with the clearest way forward."
        actions={
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <LinkButton
                href={siteContent.contact.projectFormHref}
                external
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
              >
                Start the 2-minute brief
              </LinkButton>
              <LinkButton href={siteContent.contact.emailHref} variant="outlined" size="large">
                Email directly
              </LinkButton>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
              <Chip size="small" label="Takes about 2 minutes" variant="outlined" />
              <Chip size="small" label="Reply in 1 business day" variant="outlined" />
              <Chip size="small" label="Direct with the builder" variant="outlined" />
            </Stack>
          </Stack>
        }
      />

      <PageSection>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="overline" color="primary" sx={{ display: "block", mb: 1 }}>
                  01
                </Typography>
                <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
                  What happens next
                </Typography>
                <Stack spacing={1.5}>
                  {nextSteps.map((step) => (
                    <Typography key={step} variant="body2" color="text.secondary">
                      · {step}
                    </Typography>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="overline" color="primary" sx={{ display: "block", mb: 1 }}>
                  02
                </Typography>
                <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
                  Best fit projects
                </Typography>
                <Stack spacing={1.5}>
                  {fitChecks.map((item) => (
                    <Typography key={item} variant="body2" color="text.secondary">
                      · {item}
                    </Typography>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </PageSection>

      <JsonLd
        id="watermelon-start-project-page-structured-data"
        data={getWebPageStructuredData({
          path: pagePath,
          name: pageTitle,
          description: pageDescription,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: "Start a project", url: absoluteUrl(pagePath) },
          ],
        })}
      />
    </MarketingPage>
  );
}
