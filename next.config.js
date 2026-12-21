import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/next2",
  assetPrefix: "/next2/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;