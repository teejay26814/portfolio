import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    // Next 16 only allows quality 75 by default; project screenshots use 95.
    qualities: [75, 95],
  },
};

export default nextConfig;
