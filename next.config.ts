import type { NextConfig } from 'next';

// Static export for Cloudflare Workers (static assets).
// Every page is pre-rendered at build time into the `out/` folder.
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    // No image optimization server on a static host — photos in public/projects
    // are already compressed JPGs (~300 KB max), so they are served as-is.
    unoptimized: true,
  },
  // Cache-Control for /projects/* now lives in public/_headers.
};
export default nextConfig;
