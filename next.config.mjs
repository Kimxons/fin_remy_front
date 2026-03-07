/** @type {import('next').NextConfig} */
const backendTarget = process.env.API_PROXY_TARGET || "http://127.0.0.1:8000";

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false, // Enable Next.js image optimization
    formats: ['image/webp', 'image/avif'], // Modern formats for better compression
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], // Responsive breakpoints
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384], // Icon and thumbnail sizes
    minimumCacheTTL: 60, // Cache optimized images for 60 seconds
    domains: [], // Add external image domains here if needed
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Enable React Router compatibility
  trailingSlash: false,
  // Compress output
  compress: true,
  // Power optimization
  poweredByHeader: false, // Remove X-Powered-By header for security
  async rewrites() {
    return [
      {
        source: "/api-proxy/:path*",
        destination: `${backendTarget}/:path*`,
      },
    ];
  },
}

export default nextConfig
