import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        /* protocol: 'http',
        hostname: 'localhost',
        port: '1337', 
        */
        protocol: 'https',
        hostname: 'loved-basketball-ffd59e3dd7.strapiapp.com',
        pathname: '/uploads/**',
      },
    ],
  },
};

export default nextConfig;
