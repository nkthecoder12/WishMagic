export default {
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingIncludes: {
    "/og/*": [
      "./public/*.webp",
      "./public/magic/*.webp",
      "./public/fonts/*.woff",
    ],
  },
  async headers() {
    const production = process.env.NODE_ENV === "production";
    const policy =
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.google-analytics.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com; media-src 'self' blob:; font-src 'self' data:; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'";

    return [
      {
        source: "/:path*",
        headers: [
          ...(production
            ? [{ key: "Content-Security-Policy", value: policy }]
            : []),
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/wish/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
      ...(production && process.env.NEXT_PUBLIC_ADS_APPROVED === "yes"
        ? [
            {
              source: "/christmas-traditions",
              headers: [
                {
                  key: "Content-Security-Policy",
                  value: policy
                    .replace(
                      "frame-src 'none'",
                      "frame-src https://*.doubleclick.net https://*.googlesyndication.com https://*.google.com",
                    )
                    .replace(
                      "script-src 'self'",
                      "script-src https://*.googlesyndication.com https://*.doubleclick.net https://fundingchoicesmessages.google.com 'self'",
                    )
                    .replace(
                      "img-src 'self'",
                      "img-src https://*.doubleclick.net https://*.googlesyndication.com https://*.google.com 'self'",
                    )
                    .replace(
                      "connect-src 'self'",
                      "connect-src https://*.doubleclick.net https://*.googlesyndication.com https://*.google.com 'self'",
                    ),
                },
              ],
            },
          ]
        : []),
    ];
  },
};
