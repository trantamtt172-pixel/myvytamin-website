import type { NextConfig } from "next";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images-eu.ssl-images-amazon.com",
        pathname: "/images/P/**",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
        pathname: "/images/I/**",
      },
      {
        protocol: "https",
        hostname: "www.gosupps.com",
        pathname: "/media/catalog/product/**",
      },
      {
        protocol: "https",
        hostname: "rimibaltic-res.cloudinary.com",
        pathname: "/image/upload/**",
      },
    ],
  },
  turbopack: {
    root: __dirname,
    rules: { "*.wgsl": wgslTurbopackRule({ minify: true }) },
  },
  async headers() {
    return [
      {
        source: "/assets/videos/optimized/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/assets/images/posters/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/assets/images/content/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfi¶»§q«^