import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // D1 (approved F5B): a fully static site in out/, uploaded to Cloudflare Pages. No Next.js server runs in
  // production. Headers live in public/_headers, because next.config headers() is not applied to an export.
  output: "export",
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
