import path from "node:path";
import type { NextConfig } from "next";
import { footerVideo, footerVideoFiles } from "./lib/footer-video";

const nextConfig: NextConfig = {
  images: {
    // Every image is a static file whose name changes when it does.
    minimumCacheTTL: 31536000,
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: path.join(import.meta.dirname),
  },
  async headers() {
    return footerVideoFiles.map((source) => ({
      source,
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    }));
  },
  async redirects() {
    return [
      ...["/art/footer-video.mp4", "/art/footer-video.5a6f80759c7b.mp4"].map(
        (source) => ({ source, destination: footerVideo.wide, permanent: true }),
      ),
      {
        source: "/contact",
        destination: "/start-project",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
