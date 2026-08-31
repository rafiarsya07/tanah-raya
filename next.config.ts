import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  images: {
    // Sites serves local assets directly. This avoids a runtime optimizer hop
    // that can leave image slots blank on the first production render.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    // Enabled so hosted photography can be dropped in without code changes.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
