import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
