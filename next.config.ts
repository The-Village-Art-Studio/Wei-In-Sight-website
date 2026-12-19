import type { NextConfig } from "next";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://weiinsight.com"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  images: {
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '54321',
      },
    ],
  },
  async redirects() {
    return [
      // Consolidate www.weiinsight.com onto canonical apex domain weiinsight.com
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.weiinsight.com',
          },
        ],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Link',
            value: `<${SITE_URL}/llms.txt>; rel="describedby"; type="text/plain"`,
          },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
