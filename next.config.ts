import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The recipe photos are already made in their final sizes (card 640x360, hero 1200x675, icon 256x256 webp),
  // so they are served as they are. Vercel's image optimisation has a monthly limit on the free plan;
  // once it runs out every photo fails with 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED.
  images: { unoptimized: true },
};

export default nextConfig;
