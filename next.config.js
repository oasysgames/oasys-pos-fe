/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Static export (`next export`) for Cloudflare Workers Static Assets.
  // The default next/image loader needs a server, so serve images as-is.
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
