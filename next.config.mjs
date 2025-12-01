/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "unsplash.com",
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
      {
        protocol: "https",
        hostname: "source.dicebear.com",
      },
      {
        protocol: "https",
        hostname: "dicebear.com",
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn3.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "imgstaticcontent.lbb.in",
      },
      {
        protocol: "https",
        hostname: "clothsvilla.com",
      },
      {
        protocol: "https",
        hostname: "www.kidsgen.com",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;
