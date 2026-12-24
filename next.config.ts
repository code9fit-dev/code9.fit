import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/checkout", destination: "/code9-pricing.html", permanent: false },
      { source: "/cart", destination: "/code9-cart.html", permanent: false },
      { source: "/login", destination: "/code9-login.html", permanent: false },
      { source: "/onboarding", destination: "/code9-onboarding.html", permanent: false },
      { source: "/onboarding/preferences", destination: "/code9-onboarding.html", permanent: false },
      { source: "/dashboard", destination: "/code9-dashboard.html", permanent: false },
      { source: "/coach/chat/:clientId", destination: "/code9-dashboard.html", permanent: false },
    ];
  },
  outputFileTracingIncludes: {
    "/api/c9/pdf": ["./src/c9-pdfs/**"],
    "/api/c9/admin/program": ["./src/c9-admin-pages/**"],
  },
  // Pin the workspace root to this project — a stray lockfile in the home
  // directory otherwise makes Next infer the wrong root.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
