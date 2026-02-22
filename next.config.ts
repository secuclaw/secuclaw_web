import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      resolveAlias: {
        // empty to avoid turbopack issues
      }
    }
  }
};

export default nextConfig;
