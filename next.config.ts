// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true, 
  experimental: {
    optimizeCss: true, 
    // nextScriptWorkers: true, 
  },
  images: {
    domains: ['substance-graphique-mylxdpuoy-maamars-projects-30b1c161.vercel.app'],
  },
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: 'substance-graphique-mylxdpuoy-maamars-projects-30b1c161.vercel.app',
  //       port: '',
  //       pathname: '/**',
  //     },
  //   ],
  // },
};

export default nextConfig;
