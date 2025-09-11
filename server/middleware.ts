import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  const origin = request.headers.get("origin") || "*";
  // Allow Vite dev server and same-origin by default
  const allowed = [
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    "http://localhost:4000",
    origin,
  ];
  const allowOrigin = allowed.includes(origin) ? origin : "*";

  response.headers.set("Access-Control-Allow-Origin", allowOrigin);
  response.headers.set("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight quickly
  if (request.method === "OPTIONS") {
    return new NextResponse(null, { headers: response.headers });
  }

  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};


