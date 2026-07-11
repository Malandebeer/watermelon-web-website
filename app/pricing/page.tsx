import type { Metadata } from "next";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Card as ShadCard,
  CardContent as ShadCardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LinkButton } from "@/components/link-button";
import { JsonLd } from "@/components/json-ld";
import {
  FinalCta,
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { getPricingPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import { cn } from "@/lib/utils";

const pageTitle = "Website Pricing";
const pageDescription =
  "Simple Watermelon Web pricing for new websites from R499 per month, existing site upgrades from R2000, and quoted custom web apps.";
const pagePath = "/pricing";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const includedItems = [
  "Direct work with the person designing and building the site.",
  "Modern stack: Next.js, Tailwind, accessible, fast by default.",
  "Mobile-first layouts and clean, considered interactions.",
  "Indexable structure, metadata, sitemap, OG tags, robots: handled.",
  "One revision round per stage, more if the work needs it.",
  "Launch support, domain setup, deploy, post-launch tidy-up.",
];

export default function PricingPage() {
  const { cta, home, contact } = siteContent;

  return (
    <MarketingPage>
      <PageHero overline={cta.eyebrow} title={cta.title} description={cta.description} />

      <PageSection>
        <div className="grid gap-4 md:grid-cols-3">
          {cta.pricing.map((tier) => (
            <ShadCard
              key={tier.slug}
              className={cn(
                "flex h-full flex-col",
                tier.featured && "border-primary/40 shadow-md ring-1 ring-primary/20"
              )}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{tier.label}</CardTitle>
                  {tier.featured ? <Badge>Most common</Badge> : <Badge variant="outline">{tier.tag}</Badge>}
                </div>
                <div className="pt-2">
                  <p className="text-3xl font-semibold tracking-tight">{tier.value}</p>
                  <CardDescription className="mt-1">{tier.valueSuffix}</CardDescription>
                </div>
              </CardHeader>
              <ShadCardContent className="flex-1">
                <p className="mb-4 text-sm text-muted-foreground">{tier.detail}</p>
                <Separator className="mb-4" />
                <ul className="space-y-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <CheckCircleOutlinedIcon sx={{ fontSize: 18, color: "primary.main", mt: "1px" }} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </ShadCardContent>
              <CardFooter>
                <LinkButton
                  href={contact.projectStartHref}
                  variant={tier.featured ? "contained" : "outlined"}
                  fullWidth
                >
                  {tier.cta}
                </LinkButton>
              </CardFooter>
            </ShadCard>
          ))}
        </div>
      </PageSection>

      <PageSection paper>
        <SectionHeading
          overline="What's included"
          title="Everything you actually need."
          description="Every project covers discovery, responsive build, SEO foundations, and a clean launch. No extras disguised as line items."
        />
        <Grid container spacing={2}>
          {includedItems.map((line, index) => (
            <Grid key={line} size={{ xs: 12, sm: 6 }}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: 2.5, display: "flex", gap: 2 }}>
                  <Typography variant="caption" color="primary" sx={{ minWidth: 28, fontWeight: 700 }}>
                    {String(index + 1).padStart(2, "0")}
                  </Typography>
                  <Typography variant="body2">{line}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </PageSection>

      <PageSection>
        <SectionHeading overline="Common questions" title="Pricing, explained plainly." />
        <Stack spacing={1.5} sx={{ maxWidth: 760 }}>
          {home.pricingPreview.faq.map((item) => (
            <Card key={item.question}>
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                  {item.question}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.answer}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </PageSection>

      <FinalCta
        overline="Need a custom scope?"
        title="Let's talk it through."
        secondaryHref="/services"
        secondaryLabel="See services"
      />

      <JsonLd id="watermelon-pricing-page-structured-data" data={getPricingPageStructuredData()} />
    </MarketingPage>
  );
}
