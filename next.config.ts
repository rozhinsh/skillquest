import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  basePath: process.env.GITHUB_ACTIONS === 'true' ? '/skillquest' : '',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default config;
