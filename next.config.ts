import type { NextConfig } from "next";

// A launch build without its final origin would ship canonical and Open Graph
// URLs pointing at localhost. Fail early instead.
if (process.env.SITE_PREVIEW === "false" && !process.env.SITE_URL && !process.env.URL) {
  throw new Error(
    "SITE_URL must be set (e.g. https://video.eios.example) when building with SITE_PREVIEW=false.",
  );
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Brand files keep stable names (they get replaced in place), so cache
        // for a day and revalidate rather than marking them immutable.
        source: "/brand/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

export default nextConfig;
