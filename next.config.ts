import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CLAUDE.md is this repo's single rules file for coding agents, so stop
  // `next dev` from generating a parallel AGENTS.md (rules + upgrade blocks).
  agentRules: false,
  experimental: {
    agentUpgrade: false,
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
