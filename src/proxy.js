import { NextResponse } from 'next/server'
import crypto from "crypto";

// This function can be marked `async` if using `await` inside
export function proxy(request) {
  const response = NextResponse.next();
  const pathname = request.nextUrl.pathname;
  const nonce = crypto.randomBytes(16).toString("base64");

  // csp
  response.headers.set(
    "Content-Security-Policy",
    `
      default-src 'self';

      script-src
        'self'
        'nonce-${nonce}'
        'strict-dynamic';

      style-src
        'self'
        'unsafe-inline';

      img-src
        'self'
        data:
        blob:
        https://res.cloudinary.com
        https://mindsviewmsg.vercel.app
        https://inspire-bhopal.vercel.app;

      font-src
        'self';

      connect-src
        'self'
        https://api.cloudinary.com
        https://leetcode-stats-api.herokuapp.com
        https://lottie.host
        https://cdn.jsdelivr.net
        https://unpkg.com;


      frame-src
        'self';

      base-uri 'self';
      object-src 'none';
      frame-ancestors 'none';
      upgrade-insecure-requests;
    `
      .replace(/\s{2,}/g, " ")
      .trim()
  );

  response.headers.set("x-nonce", nonce);

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|og-default.webp|manifest.webmanifest).*)",
  ],
};