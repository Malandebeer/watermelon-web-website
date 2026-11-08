import { siteContent } from "@/data/site";
import { getServicePage } from "@/data/services";
import type { caseStudies } from "@/data/case-studies";

type PricingPlan = (typeof siteContent.cta.pricing)[number];

const siteUrl = siteContent.seo.siteUrl;
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const homePageId = `${siteUrl}/#webpage`;
const serviceId = `${siteUrl}/#professional-service`;
const offerCatalogId = `${siteUrl}/pricing#offer-catalog`;

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function getPricingPlanBySlug(slug: string) {
  return siteContent.cta.pricing.find((plan) => plan.slug === slug);
}

export function getProductUrl(plan: Pick<PricingPlan, "slug">) {
  return absoluteUrl(`/products/${plan.slug}`);
}

export function getCanvaProductUrl(plan: Pick<PricingPlan, "slug">) {
  return absoluteUrl(`/canva/${plan.slug}`);
}

export function getPricingUrl(plan?: Pick<PricingPlan, "slug">) {
  return plan ? absoluteUrl(`/pricing#${plan.slug}`) : absoluteUrl("/pricing");
}

export function getBreadcrumbStructuredData(
  items: Array<{ name: string; url: string }>,
  id?: string,
) {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getWebPageStructuredData({
  path,
  name,
  description,
  breadcrumbs,
}: {
  path: string;
  name: string;
  description: string;
  breadcrumbs: Array<{ name: string; url: string }>;
}) {
  const url = absoluteUrl(path);
  const webPageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationStructuredData,
      websiteStructuredData,
      professionalServiceStructuredData,
      {
        "@type": "WebPage",
        "@id": webPageId,
        url,
        name,
        description,
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en-ZA",
      },
      getBreadcrumbStructuredData(breadcrumbs, breadcrumbId),
    ],
  };
}

function getOffer(plan: PricingPlan) {
  const offer = {
    "@type": "Offer",
    "@id": `${getProductUrl(plan)}#offer`,
    url: getProductUrl(plan),
    priceCurrency: plan.priceCurrency,
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@id": organizationId },
  };

  if (plan.priceAmount === null) {
    return {
      ...offer,
      description: `${plan.value}. ${plan.valueSuffix}. ${plan.detail}`,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: plan.priceCurrency,
        description: plan.valueSuffix,
      },
    };
  }

  return {
    ...offer,
    price: plan.priceAmount.toString(),
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: plan.priceAmount,
      priceCurrency: plan.priceCurrency,
      unitText: plan.unitText,
    },
  };
}

export function getProductStructuredData(plan: PricingPlan) {
  const service = getServicePage(plan.slug);
  return {
    "@type": "Service",
    "@id": `${getProductUrl(plan)}#service`,
    name: service?.name ?? plan.label,
    description: service?.description ?? plan.detail,
    url: getProductUrl(plan),
    image: [
      absoluteUrl(siteContent.seo.ogImage),
      absoluteUrl("/watermelon-logo.png"),
    ],
    provider: { "@id": serviceId },
    serviceType: service?.name ?? "Website design and development",
    category: "Web design and development services",
    areaServed: [
      { "@type": "Country", name: "South Africa" },
      { "@type": "Place", name: "Worldwide" },
    ],
    offers: getOffer(plan),
  };
}

const organizationStructuredData = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteContent.brand.name,
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/watermelon-logo.png"),
    width: 512,
    height: 264,
  },
  image: absoluteUrl(siteContent.seo.ogImage),
  email: siteContent.contact.email,
  sameAs: ["https://www.instagram.com/malan_debeer?obrf=OHlvNW52OWRvNGV5&utm_source=qr"],
  location: {
    "@type": "Place",
    name: "Riversdale, Western Cape, South Africa",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: siteContent.contact.email,
    url: siteUrl,
    areaServed: ["ZA", "Worldwide"],
    availableLanguage: ["en"],
  },
};

const websiteStructuredData = {
  "@type": "WebSite",
  "@id": websiteId,
  name: siteContent.brand.name,
  url: siteUrl,
  description: siteContent.seo.description,
  publisher: { "@id": organizationId },
  inLanguage: "en-ZA",
};

const homePageStructuredData = {
  "@type": "WebPage",
  "@id": homePageId,
  url: siteUrl,
  name: siteContent.seo.title,
  description: siteContent.seo.description,
  isPartOf: { "@id": websiteId },
  about: { "@id": serviceId },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: absoluteUrl(siteContent.seo.ogImage),
    width: siteContent.seo.ogImageWidth,
    height: siteContent.seo.ogImageHeight,
  },
  inLanguage: "en-ZA",
};

const professionalServiceStructuredData = {
  "@type": "ProfessionalService",
  "@id": serviceId,
  name: siteContent.brand.name,
  alternateName: siteContent.brand.descriptor,
  url: siteUrl,
  image: absoluteUrl(siteContent.seo.ogImage),
  description: siteContent.seo.description,
  areaServed: [
    { "@type": "Country", name: "South Africa" },
    { "@type": "Place", name: "Worldwide" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riversdale",
    addressRegion: "Western Cape",
    addressCountry: "ZA",
  },
  sameAs: ["https://www.instagram.com/malan_debeer?obrf=OHlvNW52OWRvNGV5&utm_source=qr"],
  knowsAbout: siteContent.services.map((service) => service.title),
  priceRange: "From R499 per month",
  hasOfferCatalog: { "@id": offerCatalogId },
  makesOffer: siteContent.cta.pricing.map((plan) => ({
    "@id": `${getProductUrl(plan)}#offer`,
  })),
};

const offerCatalogStructuredData = {
  "@type": "OfferCatalog",
  "@id": offerCatalogId,
  name: "Watermelon Web pricing",
  url: getPricingUrl(),
  itemListElement: siteContent.cta.pricing.map((plan, index) => ({
    "@type": "Offer",
    "@id": `${getProductUrl(plan)}#offer`,
    position: index + 1,
    itemOffered: { "@id": `${getProductUrl(plan)}#service` },
    url: getProductUrl(plan),
    priceCurrency: plan.priceCurrency,
    ...(plan.priceAmount === null
      ? {}
      : { price: plan.priceAmount.toString() }),
  })),
};

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationStructuredData,
    websiteStructuredData,
    professionalServiceStructuredData,
  ],
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationStructuredData,
    websiteStructuredData,
    homePageStructuredData,
    professionalServiceStructuredData,
    offerCatalogStructuredData,
    ...siteContent.cta.pricing.map(getProductStructuredData),
    getBreadcrumbStructuredData([{ name: "Home", url: siteUrl }]),
  ],
};

export function getPricingPageStructuredData() {
  const pricingUrl = getPricingUrl();
  const breadcrumbId = `${pricingUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationStructuredData,
      websiteStructuredData,
      professionalServiceStructuredData,
      {
        "@type": "WebPage",
        "@id": `${pricingUrl}#webpage`,
        url: pricingUrl,
        name: "Website Design Prices in South Africa",
        description: siteContent.cta.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en-ZA",
      },
      offerCatalogStructuredData,
      ...siteContent.cta.pricing.map(getProductStructuredData),
      getBreadcrumbStructuredData(
        [
          { name: "Home", url: siteUrl },
          { name: "Pricing", url: pricingUrl },
        ],
        breadcrumbId,
      ),
    ],
  };
}

export function getProductPageStructuredData(plan: PricingPlan) {
  const service = getServicePage(plan.slug);
  const page = getWebPageStructuredData({
    path: `/products/${plan.slug}`,
    name: service?.title ?? plan.label,
    description: service?.description ?? plan.detail,
    breadcrumbs: [
      { name: "Home", url: siteUrl },
      { name: "Services", url: absoluteUrl("/services") },
      { name: service?.name ?? plan.label, url: getProductUrl(plan) },
    ],
  });
  return {
    ...page,
    "@graph": [...page["@graph"], getProductStructuredData(plan)],
  };
}

export function getCollectionPageStructuredData({
  path,
  name,
  description,
  items,
}: {
  path: string;
  name: string;
  description: string;
  items: Array<{ name: string; path: string }>;
}) {
  const page = getWebPageStructuredData({
    path,
    name,
    description,
    breadcrumbs: [
      { name: "Home", url: siteUrl },
      { name: path === "/work" ? "Work" : "Services", url: absoluteUrl(path) },
    ],
  });
  return {
    ...page,
    "@graph": page["@graph"].map((node) =>
      node["@type"] === "WebPage"
        ? {
            ...node,
            "@type": "CollectionPage",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: items.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                url: absoluteUrl(item.path),
              })),
            },
          }
        : node,
    ),
  };
}

export function getCaseStudyStructuredData(
  study: (typeof caseStudies)[number],
) {
  const path = `/work/${study.slug}`;
  const page = getWebPageStructuredData({
    path,
    name: study.title,
    description: study.description,
    breadcrumbs: [
      { name: "Home", url: siteUrl },
      { name: "Work", url: absoluteUrl("/work") },
      { name: study.project.title, url: absoluteUrl(path) },
    ],
  });
  return {
    ...page,
    "@graph": [
      ...page["@graph"],
      {
        "@type": "CreativeWork",
        "@id": `${absoluteUrl(path)}#project`,
        name: study.title,
        description: study.description,
        url: absoluteUrl(path),
        image: absoluteUrl(study.project.image),
        creator: { "@id": organizationId },
        mainEntityOfPage: { "@id": `${absoluteUrl(path)}#webpage` },
        workExample: {
          "@type": "WebSite",
          name: study.project.title,
          url: study.project.href,
        },
        inLanguage: "en-ZA",
      },
    ],
  };
}
