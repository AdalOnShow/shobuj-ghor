import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: `npm run build` writes the whole site to `out/`.
  output: "export",
  // The default image optimizer needs a server. Photos are pre-resized
  // by `npm run photos` instead (see scripts/optimize-photos.mjs).
  images: { unoptimized: true },
};

export default nextConfig;
