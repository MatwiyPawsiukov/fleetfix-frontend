import { NextResponse, type NextRequest } from "next/server";

// Public site i18n (see lib/i18n.ts). Pages live in app/(site)/[lang]/.
// - Ukrainian (default) keeps the unprefixed URLs: /pricing is served from /uk/pricing.
// - German lives under /de and needs no handling here.
// - /uk/... is redirected to the unprefixed URL so each page has one address.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname === "/uk" || pathname.startsWith("/uk/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = pathname === "/" ? "/uk" : `/uk${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Only the public site pages; app routes (/login, /dashboard, /portal…) are untouched.
  // Keep in sync with sitePaths in lib/i18n.ts.
  matcher: ["/", "/features", "/how-it-works", "/pricing", "/faq", "/contact", "/uk", "/uk/:path*"],
};
