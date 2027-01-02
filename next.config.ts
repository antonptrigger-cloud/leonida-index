import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // Tile and preview URLs carry a ?v=<hash> that changes whenever the base map is swapped, so they can be cached forever.
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/map/tiles/:path*", headers: immutable },
      { source: "/map/base-preview.webp", headers: immutable },
      { source: "/map/art/:path*", headers: immutable },
      { source: "/map/art-preview.webp", headers: immutable },
      // The production *.vercel.app alias serves the same pages as www. Keep it out of search indexes.
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/guides/achievements", destination: "/guides/trophies", permanent: true },
      // /index serves a copy of the homepage (canonical points home); send it home permanently.
      { source: "/index", destination: "/", permanent: true },
    ];
  },
  images: {
    // Map assets carry a ?v=<hash> cache-buster that changes when the base map is swapped.
    localPatterns: [{ pathname: "/map/**" }, { pathname: "/**", search: "" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
