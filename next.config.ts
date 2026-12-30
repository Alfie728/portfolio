import type { NextConfig } from "next";

const demos = ["tidelark", "touchreel", "stepfolio"];

const nextConfig: NextConfig = {
  // The landing pages are static exports in public/demos.
  async rewrites() {
    return demos.map((name) => ({
      source: `/demos/${name}`,
      destination: `/demos/${name}/index.html`,
    }));
  },
  async headers() {
    return [
      {
        source: "/demos/:name/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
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
