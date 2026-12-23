import path from "node:path";
import type { NextConfig } from "next";
import { clientScriptHash } from "./src/lib/inline";

const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  // Only our one script may run, matched by its fingerprint. Next's dev server needs looser rules.
  `script-src ${isDev ? "'self' 'unsafe-inline' 'unsafe-eval'" : clientScriptHash}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "form-action 'self' https://www.azzurrohotels.com https://azzurrohotels.com https://olympichotels.com.au https://wa.me https://api.whatsapp.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const forever = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(".") },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "Strict-Transport-Security", value: "max-age=63072000" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        // Next's dev server labels one of its own scripts as JSON, which this header would block
        ...(isDev ? [] : [{ key: "X-Content-Type-Options", value: "nosniff" }]),
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
      ],
    },
    { source: "/fonts/:file*", headers: forever },
    // Rename a photo when you replace it, because browsers keep these for a year.
    { source: "/photos/:file*", headers: forever },
  ],
};

export default config;
