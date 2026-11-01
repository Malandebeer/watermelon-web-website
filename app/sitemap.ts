import type { MetadataRoute } from "next";
import { siteContent } from "@/data/site";
import { absoluteSiteUrl } from "@/data/seo";
import { servicePages, servicePath } from "@/data/services";
import { caseStudies } from "@/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteContent.seo.lastModified);
  // Dates represent substantive editorial changes, never the current build time.
  const updatedPages = [
    { path: "/", priority: 1, changeFrequency: "monthly" as const },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return [
    ...updatedPages.map((page) => ({
      url: absoluteSiteUrl(page.path),
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...servicePages.map((service) => ({
      url: absoluteSiteUrl(servicePath(service.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...caseStudies.map((study) => ({
      url: absoluteSiteUrl(`/work/${study.slug}`),
      lastModified,
      images: [absoluteSiteUrl(study.project.image)],
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // The exact last substantive update of these pages is not recorded.
    // Omit lastmod rather than claiming they changed with the SEO release.
    ...[
      "/support",
      "/start-project",
      "/terms",
      "/privacy",
      "/refunds-cancellations",
    ].map((path) => ({
      url: absoluteSiteUrl(path),
    })),
  ];
}
