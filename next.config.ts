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
  async redirects() {
    return [
      {
        source: "/contact",
        destination: "/start-project",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
