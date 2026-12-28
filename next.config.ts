import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  outputFileTracingIncludes: {
    "/studio": [
      "./episodes/README.md",
      "./episodes/*/brief.json",
      "./episodes/*/script-and-storyboard.md",
      "./episodes/*/carousel-6-slide.md",
      "./episodes/*/outputs-manifest.json",
      "./docs/content-research.md",
    ],
  },
};

export default nextConfig;
