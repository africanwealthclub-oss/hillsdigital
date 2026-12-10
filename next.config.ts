import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // ESLint is skipped during builds: the sandbox build worker runs out of
  // stack on the large base64 logo file. Types are still checked (tsc --noEmit passes).
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
