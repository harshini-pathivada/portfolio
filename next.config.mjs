/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Depop feature-ideas demo is a static Vite build in public/depop.
  // Next doesn't serve index.html for a folder in public, so map the URL to it.
  async rewrites() {
    return [{ source: "/depop", destination: "/depop/index.html" }];
  },
};

export default nextConfig;
