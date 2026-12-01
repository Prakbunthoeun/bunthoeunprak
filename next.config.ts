import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.48.1"],
  devIndicators: false,
  reactStrictMode: true,
};

export default nextConfig;
