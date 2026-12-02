import type { NextConfig } from "next";

// Server app (Vercel). Dropped static export so API routes / order handling work.
const nextConfig: NextConfig = {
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
