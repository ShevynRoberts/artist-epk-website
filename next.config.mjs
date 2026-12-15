/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  // The approved static experience is served at the existing canonical homepage.
  // Keep the original React components for future development; no hosting migration.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/artist-home.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
};

export default nextConfig;
