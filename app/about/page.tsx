import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { JsonLd } from "@/components/json-ld";
import {
  FinalCta,
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";

const pageTitle = "About Watermelon Web";
const pageDescription =
  "Watermelon Web is a one-person web design and development studio for clean websites, small web apps, upgrades, and launch support.";
const pagePath = "/about";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function AboutPage() {
  const { about } = siteContent;

  return (
    <MarketingPage>
      <PageHero overline={about.eyebrow} title={about.title} description={about.description} />

      <PageSection>
        <SectionHeading
          overline="Why solo"
          title="No middlemen. Just the work."
          description="The best small-studio advantage is focus. You work directly with the person thinking through the design, writing the interface structure, and building the finished site."
        />
        <Grid container spacing={2}>
          {about.points.map((point, index) => (
            <Grid key={point} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  p: 3,
                  height: "100%",
                  borderRadius: 2,
                  border: 1,
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
              >
                <Typography variant="caption" color="primary" sx={{ fontWeight: 700 }}>
                  {String(index + 1).padStart(2, "0")}
                </Typography>
                <Typography variant="h5" component="h3" sx={{ mt: 1.5 }}>
                  {point}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </PageSection>

      <PageSection paper>
        <SectionHeading
          overline="How I work"
          title="A few rules I stick to."
          description="Strong enough to be memorable, quiet enough to be usable, and built well enough that launch day is not the end of the story."
        />
        <Stack spacing={1.5}>
          {about.manifesto.map((line, index) => (
            <Box
              key={line}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "56px 1fr" },
                gap: 2,
                p: 2.5,
                borderRadius: 2,
                border: 1,
                borderColor: "divider",
                bgcolor: "background.default",
              }}
            >
              <Typography variant="caption" color="primary" sx={{ pt: 0.5, fontWeight: 700 }}>
                {String(index + 1).padStart(2, "0")}
              </Typography>
              <Typography variant="h5" component="p" sx={{ fontWeight: 550 }}>
                {line}
              </Typography>
            </Box>
          ))}
        </Stack>
      </PageSection>

      <FinalCta title="Bring me the site your business deserves." />

      <JsonLd
        id="watermelon-about-page-structured-data"
        data={getWebPageStructuredData({
          path: pagePath,
          name: pageTitle,
          description: pageDescription,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: "About", url: absoluteUrl(pagePath) },
          ],
        })}
      />
    </MarketingPage>
  );
}
