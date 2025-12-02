/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      // {
      //   protocol: "https",
      //   hostname: "images.unsplash.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "source.unsplash.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "unsplash.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "api.dicebear.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "source.dicebear.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "dicebear.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "encrypted-tbn3.gstatic.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "imgstaticcontent.lbb.in",
      // },
      // {
      //   protocol: "https",
      //   hostname: "clothsvilla.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "www.kidsgen.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "www.pexels.com",
      // }
      // ,{
      //   protocol: "https",
      //   hostname:"upload.wikimedia.org"
      // },
      // {
      //   protocol: "https",
      //   hostname:"images.pexels.com"
      // },
      //  {
      //   protocol: "https",
      //   hostname: "i.pinimg.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "images.picxy.com",
      // },
      // {
      //   protocol: "https",
      //   hostname: "houseofelegance.in",
      // },
      {
        protocol: "https",
        hostname: "**"
      }
    ],
  },
};

export default nextConfig;
