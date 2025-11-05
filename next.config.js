/** @type {import('next').NextConfig} */
const nextConfig = {
  // allow remote Unsplash etc. – keep or remove if you go local-only
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

module.exports = nextConfig;
