import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_SUBDOMAIN = (process.env.ADMIN_SUBDOMAIN || "admin").toLowerCase();
const STRICT_SUBDOMAIN = process.env.ADMIN_STRICT_SUBDOMAIN !== "false";

function isAdminHost(hostHeader: string): boolean {
  const hostname = hostHeader.toLowerCase().split(":")[0];
  // Matches admin.localhost, admin.profetadiario.com, admin.seudominio.com.br, etc.
  return (
    hostname === `${ADMIN_SUBDOMAIN}.localhost` ||
    hostname.startsWith(`${ADMIN_SUBDOMAIN}.`)
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host") || "";
  const onAdminSubdomain = isAdminHost(host);

  // Skip static assets & Next.js internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/media") ||
    pathname.startsWith("/uploads") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // 1. Inside the employee subdomain (e.g., admin.seudominio.com or admin.localhost:3000)
  if (onAdminSubdomain) {
    // Allow API routes directly
    if (pathname.startsWith("/api")) {
      return NextResponse.next();
    }

    // Root "/" on admin subdomain goes directly to /admin
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.rewrite(url);
    }

    // "/login" on admin subdomain rewrites cleanly to /admin/login
    if (pathname === "/login") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.rewrite(url);
    }

    // Already under /admin -> allow
    if (pathname.startsWith("/admin")) {
      return NextResponse.next();
    }

    // Any other non-admin path on admin subdomain -> rewrite to /admin
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.rewrite(url);
  }

  // 2. On the public newspaper domain (e.g., seudominio.com or localhost:3000)
  // Block direct access to /admin so regular visitors never see or reach the admin portal
  if (STRICT_SUBDOMAIN && pathname.startsWith("/admin")) {
    const url = request.nextUrl.clone();
    url.pathname = "/404";
    return NextResponse.rewrite(url, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

