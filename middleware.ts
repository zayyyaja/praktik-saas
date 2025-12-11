import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("spmb_token")?.value;
  const { pathname } = req.nextUrl;

  const isAuthenticated = Boolean(token);

  const protectedPaths = [
    "/dashboard",
    "/formulir",
    "/data-diri",
    "/upload-berkas",
    "/pengumuman",
  ];

  const isProtected = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  // Belum login → guard dashboard pages
  if (isProtected && !isAuthenticated) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Sudah login → cegah balik ke login page
  if (pathname === "/" && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/formulir/:path*",
    "/data-diri/:path*",
    "/upload-berkas/:path*",
    "/pengumuman/:path*",
  ],
};
