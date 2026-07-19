import { NextResponse } from 'next/server'
import crypto from "crypto";

// This function can be marked `async` if using `await` inside
export function proxy(request) {
  const pathname = request.nextUrl.pathname;
  const nonce = crypto.randomBytes(16).toString("base64");
  const cspHeader = `
      default-src 'self';

      script-src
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
        https://leetcode.com/graphql
        https://res.cloudinary.com
        https://*.googleapis.com
        https://*.firebaseio.com
        https://identitytoolkit.googleapis.com
        https://securetoken.googleapis.com
        https://firestore.googleapis.com
        https://api.cloudinary.com
        https://leetcode-stats-api.herokuapp.com
        https://lottie.host
        https://cdn.jsdelivr.net
        https://api.emailjs.com/api/v1.0/email/send
        https://unpkg.com;


      frame-src
        'self'
        https://ishan-portfolio-66734.firebaseapp.com;

      base-uri 'self';
      object-src 'none';
      frame-ancestors 'none';
      upgrade-insecure-requests;
    `;
  const contentSecurityPolicyHeaderValue = cspHeader
    .replace(/\s{2,}/g, ' ')
    .trim();


  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)

  requestHeaders.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
  response.headers.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue
  )

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}