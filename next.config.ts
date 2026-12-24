import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // The old vercel.app address sends everything to the client domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "the90-s-club.vercel.app" }],
        destination: "https://www.the90sclub.in/:path*",
        permanent: true,
      },
      { source: "/contact", destination: "/visit", statusCode: 301 },
      { source: "/rooftop-pub", destination: "/#gallery", statusCode: 302 },
      { source: "/craft-beer", destination: "/menu", statusCode: 302 },
      { source: "/occasions", destination: "/#parties", statusCode: 302 },
      { source: "/about", destination: "/#story", statusCode: 302 },
    ];
  },
  // Ad landing pages are plain HTML in public/ (see README, "Ad landing pages").
  // Next.js does not serve index.html for a folder, so each address is rewritten to its file.
  async rewrites() {
    return [
      { source: "/team-lunch-dinner", destination: "/team-lunch-dinner/index.html" },
      { source: "/team-lunch-dinner/thank-you", destination: "/team-lunch-dinner/thank-you.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/team-lunch-dinner/:folder(img|fonts)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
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
