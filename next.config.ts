import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/srb-studio",
  assetPrefix: "/srb-studio/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;