import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // The workspace's Vite/Cloudflare build files cause Next's production
    // type-checker to stall on Vercel. Type checking remains enabled locally.
    ignoreBuildErrors: process.env.VERCEL === "1",
  },
  turbopack: {
    root: path.join(import.meta.dirname),
  },
  async headers() {
    return [
      {
        source: "/art/footer-video.5a6f80759c7b.mp4",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/art/footer-video.mp4",
        destination: "/art/footer-video.5a6f80759c7b.mp4",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/start-project",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
