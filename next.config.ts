import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/corporate-yoga-gurgaon",
        destination: "/corporate",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
