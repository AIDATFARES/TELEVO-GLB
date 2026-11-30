/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      // Old reseller URL
      { source: '/sellers', destination: '/reseller', permanent: true },
      // Article 1: Firestick Setup Guide Redirects
      {
        source: '/blog/how-to-setup-iptv-firestick-complete-guide',
        destination: '/blog/setup-iptv-firestick-guide',
        permanent: true,
      },
      {
        source: '/blog/how-to-setup-iptv-on-firestick-guide',
        destination: '/blog/setup-iptv-firestick-guide',
        permanent: true,
      },
      // Article 2: Best IPTV Players Redirects
      {
        source: '/blog/best-iptv-players-2026-comparison',
        destination: '/blog/best-iptv-players',
        permanent: true,
      },
      {
        source: '/blog/best-iptv-players-comparison',
        destination: '/blog/best-iptv-players',
        permanent: true,
      },
      // Article 3: Fix Buffering & Freezing Redirects
      {
        source: '/blog/how-to-fix-iptv-buffering-freezing-guide',
        destination: '/blog/fix-iptv-buffering-freezing',
        permanent: true,
      },
      {
        source: '/blog/how-to-fix-iptv-buffering-freezing',
        destination: '/blog/fix-iptv-buffering-freezing',
        permanent: true,
      },
      // Article 4: IPTV Smarters Pro Guide Redirects
      {
        source: '/blog/iptv-smarters-pro-setup-configuration-guide',
        destination: '/blog/iptv-smarters-pro-guide',
        permanent: true,
      },
      {
        source: '/blog/iptv-smarters-pro-setup-guide',
        destination: '/blog/iptv-smarters-pro-guide',
        permanent: true,
      },
      // Article 5: 4K Live Sports Guide Redirects
      {
        source: '/blog/streaming-live-sports-in-4k-speed-device-requirements',
        destination: '/blog/stream-live-sports-4k-guide',
        permanent: true,
      },
      {
        source: '/blog/streaming-live-sports-in-4k-requirements',
        destination: '/blog/stream-live-sports-4k-guide',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
