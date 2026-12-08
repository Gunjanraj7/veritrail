import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/*
 * Content Security Policy, without nonces: every page is static, and a nonce
 * would force each one to render per request. Inline scripts stay allowed
 * because Next's static HTML needs them; everything else is locked to this
 * site. There are no third-party scripts, fonts or images to allow, and no
 * user HTML is ever injected (React escapes all text). `unsafe-eval` is only
 * for the dev server's hot reload.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // No upgrade-insecure-requests: Vercel already forces HTTPS (HSTS), every
  // resource is same-origin, and the directive breaks `next start` on http.
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Older browsers that ignore frame-ancestors: no framing (clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The demo uses none of these, so nothing embedded can ask for them.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  // Coding-agent rules live in one local file, so stop `next dev` from
  // generating a parallel AGENTS.md (rules + upgrade blocks).
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  // The prototype's home is the queue. A redirect rather than a page, so
  // "/app" never renders anything of its own.
  async redirects() {
    return [{ source: "/app", destination: "/app/queue", permanent: false }];
  },
  // Tailwind v4 runs as a Turbopack loader in Next 16.5 (no PostCSS config).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
