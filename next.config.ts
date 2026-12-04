import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins: ['*.manus.computer', '*.manus.space', '8328-i5300g7jox0pozhdzlt2b-1bffe2b6.us5.manus.computer', '127.0.0.1'],
};
export default nextConfig;
