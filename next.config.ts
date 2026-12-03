import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: no server actions, no API routes. `npm run build` writes ./out
  output: "export",
  images: { unoptimized: true },
  // cacheComponents / partialPrefetching (create-next-app defaults) are not
  // supported with output: "export" in Next 16.5, and a static page doesn't need them.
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
