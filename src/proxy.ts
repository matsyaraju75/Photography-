import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  const pathname = request.nextUrl.pathname;
  const method = request.method;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return new NextResponse(null, { status: 404 });
  }

  if (pathname === "/api/settings" || pathname === "/api/projects") {
    return new NextResponse(null, { status: 404 });
  }

  if (pathname === "/api/enquiries" && method !== "POST") {
    return new NextResponse(null, { status: 404 });
  }

  if (pathname === "/api/availability" && method !== "GET") {
    return new NextResponse(null, { status: 404 });
  }

  if (
    pathname === "/api/testimonials" &&
    (method !== "GET" || request.nextUrl.searchParams.get("all") === "true")
  ) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
