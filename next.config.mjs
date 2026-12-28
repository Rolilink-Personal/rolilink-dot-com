import crypto from 'crypto'

// Per-boot dev token for the /api/dev/** editor endpoints.
// Generated once per dev-server boot; inlined into client bundles via `env` below.
if (process.env.NODE_ENV === 'development') {
  process.env.BLOG_DEV_TOKEN ||= crypto.randomUUID()
  console.log(`[blog-dev] editor API token: ${process.env.BLOG_DEV_TOKEN}`)
}

const IS_DEV = process.env.NODE_ENV === 'development'

// Dev relaxes script-src only: React's dev-mode RSC debugging needs eval, and
// Vercel Analytics/Speed Insights inject <script> tags from their own origins.
// Production keeps the strict policy (React guarantees no eval in prod builds).
const SCRIPT_SRC = IS_DEV
  ? "'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://speed-insights.vercel.app"
  : "'self' 'unsafe-inline'"

const CSP = [
  "default-src 'self'",
  // 'unsafe-inline' is required for Next.js inline scripts
  `script-src ${SCRIPT_SRC}`,
  // 'unsafe-inline' is required for Tailwind style attributes/injection
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://va.vercel-scripts.com https://speed-insights.vercel.app https://cdn.syndication.twimg.com",
  "frame-src https://suno.com https://platform.twitter.com https://www.youtube.com",
  "child-src https://suno.com https://platform.twitter.com https://www.youtube.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  env: {
    BLOG_DEV_TOKEN: process.env.BLOG_DEV_TOKEN,
  },
  async redirects() {
    return [
      { source: '/panama/:path*', destination: '/es/:path*', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          { key: 'Content-Security-Policy', value: CSP },
        ],
      },
    ]
  },
}

export default nextConfig
