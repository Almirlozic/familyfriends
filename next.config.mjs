/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placecats.com",
        pathname: "/neo/**",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn4.thedogapi.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn2.thedogapi.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.thedogapi.com",
      },
    ],
  },
};

export default nextConfig;
