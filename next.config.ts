import type { NextConfig } from 'next';

// Static export: `next build` writes the whole site to ./out,
// which Cloudflare serves for free (see wrangler.jsonc).
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [390, 640, 828, 1080, 1280, 1600],
  },
};
export default nextConfig;
