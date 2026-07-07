import type { MetadataRoute } from "next";
import { siteContent } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteContent.brand.name,
    short_name: siteContent.brand.shortName,
    description: siteContent.seo.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f4f2ed",
    theme_color: "#f4f2ed",
    icons: [
      {
        src: "/watermelon-favicon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
