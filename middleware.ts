import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value || req.headers.get("authorization") || null;

  const isAuthenticated = token !== null;

  // Protected routes
  const protectedPaths = [
    "/dashboard",
    "/formulir",
    "/data-diri",
    "/upload-berkas",
    "/pengumuman",
  ];

  const { pathname } = req.nextUrl;

  // Jika akses protected page tanpa token → redirect ke login (/)
  if (protectedPaths.some((path) => pathname.startsWith(path))) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Jika sudah login tapi buka halaman login `/` → redirect ke dashboard
  if (pathname === "/" && isAuthenticated) {
    const dashboardUrl = new URL("/dashboard", req.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",                // halaman login
    "/dashboard/:path*",  
    "/formulir/:path*",  
    "/data-diri/:path*",
    "/upload-berkas/:path*",
    "/pengumuman/:path*",
  ],
};
