import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'explore.halvooo.com',
      },
      {
        protocol: 'https',
        hostname: 'dummyimage.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'supa.halvooo.com',
      },
      {
        protocol: 'https',
        hostname: 'supa.deployer3000.halvooo.com',
      },
    ],
    dangerouslyAllowSVG: true,
  },
  turbopack: {},
};

export default nextConfig;
