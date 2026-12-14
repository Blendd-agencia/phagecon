import type { NextConfig } from 'next';
const config: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  ...(process.env.PHAGECON_EXPORT === '1' ? { output: 'export' as const, distDir: '.next-export' } : {}),
  async redirects() {
    return [{ source: '/services/tailored-services', destination: '/services#tailored-support', permanent: true }];
  },
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
};
export default config;
