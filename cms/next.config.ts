import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Enable static export if needed
  // output: 'standalone',
  
  // Allow images from Supabase storage
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'supa.deployer3000.halvooo.com',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  
  // Enable server actions
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
