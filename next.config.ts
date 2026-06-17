import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zapper-pro.si",
        pathname: "/wp-content/**",
      },
    ],
  },
  trailingSlash: true,
};

export default nextConfig;
