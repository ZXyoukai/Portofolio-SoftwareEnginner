import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF first (smallest), WebP fallback — next/image negotiates via Accept
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    viewTransition: true,
    globalNotFound: true,
  },
};

export default nextConfig;
