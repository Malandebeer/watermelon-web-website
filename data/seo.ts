import type { Metadata } from "next";
import { siteContent } from "@/data/site";

type SeoMetadataOptions = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

const siteUrl = siteContent.seo.siteUrl;

export const seoDefaults = {
  locale: "en_ZA",
  language: "en-ZA",
  type: "website",
  themeColor: "#f8fbf5",
} as const;

export function absoluteSiteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function brandedTitle(title: string) {
  return title.includes(siteContent.brand.name) ? title : `${title} | ${siteContent.brand.name}`;
}

export function getOpenGraphImage(alt = siteContent.seo.ogImageAlt) {
  return [
    {
      url: siteContent.seo.ogImage,
      width: siteContent.seo.ogImageWidth,
      height: siteContent.seo.ogImageHeight,
      alt,
    },
  ];
}

export const notFoundMetadata: Metadata = {
  title: { absolute: brandedTitle("Page not found") },
  description: "This Watermelon Web page could not be found. Visit the homepage to browse web design services, recent projects and pricing.",
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false },
};

export function createSeoMetadata({
  title,
  description,
  path,
  noIndex = false,
}: SeoMetadataOptions): Metadata {
  const canonical = absoluteSiteUrl(path);
  const fullTitle = brandedTitle(title);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteContent.brand.descriptor,
      locale: seoDefaults.locale,
      type: seoDefaults.type,
      images: getOpenGraphImage(),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: siteContent.seo.ogImage, alt: siteContent.seo.ogImageAlt }],
    },
    robots: {
      index: !noIndex,
      follow: true,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
