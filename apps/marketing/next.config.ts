import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: [
    "@nichegen/ui",
    "@nichegen/demo-data",
    "@nichegen/product-config",
  ],
  devIndicators: false,
};
export default config;
