// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true, // Active le mode strict de React
  experimental: {
    optimizeCss: true, // Optimise le CSS
    // nextScriptWorkers: true, 
  },
};

export default nextConfig;
