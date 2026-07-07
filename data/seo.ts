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
  themeColor: "#06120d",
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

export function createSeoMetadata({
  title,
  description,
  path,
  noIndex = false,
}: SeoMetadataOptions): Metadata {
  const canonical = absoluteSiteUrl(path);
  const fullTitle = brandedTitle(title);

  return {
    title,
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
      images: [siteContent.seo.ogImage],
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
