import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/link-button";
import { JsonLd } from "@/components/json-ld";
import { MarketingPage, PageHero, PageSection } from "@/components/page-shell";
import { getPricingPlanBySlug, getProductPageStructuredData, getProductUrl } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteContent.cta.pricing.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPricingPlanBySlug(slug);

  if (!plan) {
    return {};
  }

  const description = `${plan.detail} ${plan.value} ${plan.valueSuffix}.`;

  return {
    ...createSeoMetadata({
      title: plan.label,
      description,
      path: `/products/${plan.slug}`,
    }),
    other: { "og:price:currency": plan.priceCurrency },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const plan = getPricingPlanBySlug(slug);

  if (!plan) {
    notFound();
  }

  return (
    <MarketingPage>
      <PageHero
        overline={plan.tag}
        title={plan.label}
        description={plan.detail}
        actions={
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ pt: 1 }}>
            <LinkButton
              href={siteContent.contact.projectStartHref}
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              {plan.cta}
            </LinkButton>
            <LinkButton href="/pricing" variant="outlined" size="large">
              All pricing
            </LinkButton>
          </Stack>
        }
      />

      <PageSection narrow>
        <Card
          itemScope
          itemType="https://schema.org/Service"
          sx={{
            ...(plan.featured ? { borderColor: "primary.main", boxShadow: 3 } : {}),
          }}
        >
          <meta itemProp="provider" content={siteContent.brand.name} />
          <meta itemProp="serviceType" content="Website design and development" />
          <meta itemProp="description" content={plan.detail} />
          <CardContent sx={{ p: 3.5 }}>
            <Stack
              direction="row"
              sx={{ mb: 2, justifyContent: "space-between", alignItems: "center" }}
            >
              <Typography variant="overline" color="text.secondary" itemProp="name">
                {plan.label}
              </Typography>
              <Badge variant={plan.featured ? "default" : "outline"}>{plan.tag}</Badge>
            </Stack>

            <Box itemProp="offers" itemScope itemType="https://schema.org/Offer">
              <meta itemProp="url" content={getProductUrl(plan)} />
              <meta itemProp="priceCurrency" content={plan.priceCurrency} />
              {plan.priceAmount !== null && (
                <meta itemProp="price" content={plan.priceAmount.toString()} />
              )}
              <link itemProp="availability" href="https://schema.org/InStock" />
              <Typography variant="h2" component="p" sx={{ fontSize: "2.75rem !important" }}>
                {plan.value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {plan.valueSuffix}
              </Typography>
            </Box>

            <Typography variant="body1" color="text.secondary" sx={{ mt: 2, mb: 3 }}>
              {plan.detail}
            </Typography>

            <Stack spacing={1.25}>
              {plan.features.map((feature) => (
                <Typography key={feature} variant="body2">
                  · {feature}
                </Typography>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </PageSection>

      <JsonLd id="watermelon-product-structured-data" data={getProductPageStructuredData(plan)} />
    </MarketingPage>
  );
}
