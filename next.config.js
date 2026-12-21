/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/next2',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
