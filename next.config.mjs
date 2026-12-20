/** @type {import('next').NextConfig} */

// Content-Security-Policy notes — every entry here is load-bearing:
//   script-src   'unsafe-inline' is required by the JSON-LD block and Next's
//                inline bootstrap; recaptcha/gstatic serve the widget script.
//   frame-src    reCAPTCHA renders its challenge in an iframe.
//   connect-src  Vercel Analytics and Speed Insights beacons.
//   style-src    'unsafe-inline' is required by Tailwind's injected styles and
//                the reCAPTCHA widget.
//   img-src      data: and blob: cover Next's image optimizer output.
// Removing any of these silently breaks the widget or analytics, so verify in
// the browser console after editing.
// Next's dev server compiles modules through eval for hot reloading, so the
// strict script-src would break HMR in the browser. Relax it in dev only —
// production still gets the eval-free policy.
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.google.com https://www.gstatic.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "frame-src https://www.google.com https://recaptcha.google.com",
  "connect-src 'self' https://www.google.com https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Only meaningful over HTTPS; ignored on localhost.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig = {
  images: { qualities: [60, 75] },
  poweredByHeader: false,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
