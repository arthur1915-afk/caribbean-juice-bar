import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ESLint is run separately; do not make deployment depend on ESLint config loading.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
