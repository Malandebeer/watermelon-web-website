import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Badge } from "@/components/ui/badge";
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

const pageTitle = "Website Design & Development Services";
const pageDescription =
  "Website design, development, small web apps, SEO foundations, launch support, and ongoing care for businesses that need a cleaner online presence.";
const pagePath = "/services";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function ServicesPage() {
  const { services, process, cta } = siteContent;

  return (
    <MarketingPage>
      <PageHero overline={services.eyebrow} title={services.title} description={services.description} />

      <PageSection>
        <Grid container spacing={2}>
          {services.items.map((service) => (
            <Grid key={service.title} size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack
                    direction="row"
                    sx={{ mb: 2, justifyContent: "space-between", alignItems: "flex-start" }}
                  >
                    <Typography variant="caption" color="primary" sx={{ fontWeight: 700 }}>
                      {service.kicker}
                    </Typography>
                    <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap" }}>
                      {service.points.map((point) => (
                        <Badge key={point} variant="secondary">
                          {point}
                        </Badge>
                      ))}
                    </Stack>
                  </Stack>
                  <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {service.copy}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </PageSection>

      <PageSection paper>
        <SectionHeading overline={process.eyebrow} title={process.title} description={process.description} />
        <Grid container spacing={2}>
          {process.steps.map((step) => (
            <Grid key={step.number} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box
                sx={{
                  p: 2.5,
                  height: "100%",
                  borderRadius: 2,
                  border: 1,
                  borderColor: "divider",
                  bgcolor: "background.default",
                }}
              >
                <Typography variant="caption" color="primary" sx={{ fontWeight: 700 }}>
                  {step.number}
                </Typography>
                <Typography variant="h5" component="h3" sx={{ mt: 1.5, mb: 1 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {step.copy}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </PageSection>

      <PageSection>
        <SectionHeading overline={cta.eyebrow} title={cta.title} description={cta.description} />
        <Grid container spacing={2}>
          {cta.pricing.map((tier) => (
            <Grid key={tier.slug} size={{ xs: 12, md: 4 }}>
              <Card
                sx={{
                  height: "100%",
                  ...(tier.featured
                    ? {
                        borderColor: "primary.main",
                        boxShadow: 3,
                      }
                    : {}),
                }}
              >
                <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", height: "100%" }}>
                  <Stack
                    direction="row"
                    sx={{ mb: 2, justifyContent: "space-between", alignItems: "center" }}
                  >
                    <Typography variant="overline" color="text.secondary">
                      {tier.label}
                    </Typography>
                    <Badge variant={tier.featured ? "default" : "outline"}>{tier.tag}</Badge>
                  </Stack>
                  <Typography variant="h2" component="p" sx={{ fontSize: "2.5rem !important", mb: 0.5 }}>
                    {tier.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                    {tier.valueSuffix}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {tier.detail}
                  </Typography>
                  <Stack spacing={1} sx={{ mt: "auto" }}>
                    {tier.features.map((feature) => (
                      <Typography key={feature} variant="body2">
                        · {feature}
                      </Typography>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </PageSection>

      <FinalCta title="Let's build it." secondaryHref="/pricing" secondaryLabel="See pricing" />

      <JsonLd
        id="watermelon-services-page-structured-data"
        data={getWebPageStructuredData({
          path: pagePath,
          name: pageTitle,
          description: pageDescription,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl(pagePath) },
          ],
        })}
      />
    </MarketingPage>
  );
}
