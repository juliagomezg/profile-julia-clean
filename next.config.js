// Landing de tarjetas de lealtad (public/lealtad/). En este dominio se sirve
// en la raíz, con su propio robots.txt, sitemap.xml y llms.txt.
const LEALTAD_HOST = 'lealtad.juliagomezg.com';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'localhost',
      },
    ],
    formats: ['image/webp', 'image/avif'],
  },
  async rewrites() {
    const has = [{ type: 'host', value: LEALTAD_HOST }];
    return {
      beforeFiles: [
        { source: '/', has, destination: '/lealtad/index.html' },
        { source: '/:file(robots.txt|sitemap.xml|llms.txt)', has, destination: '/lealtad/:file' },
        { source: '/lealtad', destination: '/lealtad/index.html' },
      ],
    };
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
        ],
      },
    ];
  },
};

module.exports = nextConfig; 