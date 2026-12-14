import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the site is exported as plain files in out/ and hosted on Netlify.
  output: "export",
  trailingSlash: true,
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
