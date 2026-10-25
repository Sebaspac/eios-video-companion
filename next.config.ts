import type { NextConfig } from "next";

// Without its final origin, a launch build would point canonical and Open Graph
// URLs at localhost.
if (
  process.env.SITE_PREVIEW === "false" &&
  !process.env.SITE_URL &&
  !process.env.URL
) {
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
        // Brand files are replaced in place under the same names, so revalidate
        // instead of caching them as immutable.
        source: "/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
