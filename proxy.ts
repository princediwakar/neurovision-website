import { NextRequest, NextResponse } from "next/server";

// Match app/robots.ts: block aggressive scrapers and training crawlers while allowing search, social previews, and AI discovery
const BLOCKED_BOT_REGEX =
  /ccbot|bytespider|amazonbot|cohere-ai|diffbot|imagesiftbot|omgilibot|petalbot|ahrefsbot|semrushbot|dotbot|mj12bot|dataforseobot|blexbot|seekportbot|barkrowler/i;

export default function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") || "";

  // Drop aggressive scrapers/crawlers immediately before any page rendering or cache lookup
  if (userAgent && BLOCKED_BOT_REGEX.test(userAgent)) {
    return new NextResponse("Access Denied", {
      status: 403,
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "private, no-store",
      },
    });
  }

  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const acceptLanguage = request.headers.get("accept-language") || "";
    const prefersHindi =
      acceptLanguage.includes("hi") && !acceptLanguage.includes("en");

    if (prefersHindi) {
      const url = request.nextUrl.clone();
      url.pathname = "/hi";
      const response = NextResponse.redirect(url);
      response.headers.set("Vary", "Accept-Language");
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Intercept all page routes while excluding static assets
     */
    "/((?!_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|_static).*)",
  ],
};
