import type { NextConfig } from "next";
import { nextPathRedirects, nextPathRewrites } from "./src/lib/redirects";

const nextConfig: NextConfig = {
  reactCompiler: false,
  rewrites() {
    // afterFiles so public/book/figures and other static /book assets win over
    // the /book → /system-design page rewrite.
    return {
      beforeFiles: [],
      afterFiles: nextPathRewrites(),
      fallback: [],
    };
  },
  redirects() {
    return nextPathRedirects();
  },
  headers() {
    return [
      {
        source: "/workers/sre-python.mjs",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'none'; script-src 'self' https://cdn.jsdelivr.net 'unsafe-eval' 'wasm-unsafe-eval'; connect-src https://cdn.jsdelivr.net; worker-src 'none'",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
  poweredByHeader: false,
  // Local and cloud browsers open the dev server on 127.0.0.1. Without this,
  // Next blocks the dev assets that attach the page.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
