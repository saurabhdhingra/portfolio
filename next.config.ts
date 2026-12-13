import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All three routes are statically rendered; no dynamic data sources.
  reactStrictMode: true,
};

export default nextConfig;
