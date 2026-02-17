/** @type {import('next').NextConfig} */

const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
});
const isDev = process.env.NODE_ENV === 'development';
const stdHeaders = isDev ? [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "geolocation=(), camera=(), microphone=()" },

]
  : [

    { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "geolocation=(), camera=(), microphone=()" },

  ]

const nextConfig = {
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",

      },
    ],
    // image formats for performance
    formats: ["image/avif", "image/webp"],

    // controlled quality levels
    qualities: [75, 80, 85],
  },

  // disable Turbopack for PWA support
  turbopack: {},

  headers: () => {
    return [
      {
        source: "/:path*",
        headers: [
          // browser isolation
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },

          // std ones
          ...stdHeaders,
        ],
      },
    ];
  },

};

module.exports = withPWA(nextConfig);
