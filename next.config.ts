import type { NextConfig } from "next";

// Static export: every page is pre-rendered to plain HTML in `out/`.
// Security headers can't be set here in export mode; see public/_headers.
const nextConfig: NextConfig = {
  output: "export",
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
