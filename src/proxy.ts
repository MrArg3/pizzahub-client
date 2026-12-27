import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const legacyCookieName = "pizzahub_session";

function normalizeRole(role: unknown) {
  if (role === "vendor" || role === "admin") return role;
  return "user";
}

async function getLegacyRole(request: NextRequest) {
  const token = request.cookies.get(legacyCookieName)?.value;
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!token || !secret) return null;

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret),
    );
    return normalizeRole(payload.role);
  } catch {
    return null;
  }
}

async function getRequestRole(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });
    if (session) return normalizeRole(session.user.role);
  } catch {
    return null;
  }

  return getLegacyRole(request);
}

export async function proxy(request: NextRequest) {
  const role = await getRequestRole(request);
  const pathname = request.nextUrl.pathname;

  if (!role) {
    const signInUrl = request.nextUrl.clone();
    signInUrl.pathname = "/sign-in";
    signInUrl.search = "";
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (pathname.startsWith("/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (pathname === "/dashboard" && role === "admin") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/my-menu/:path*",
    "/add-menu-item/:path*",
    "/customer-orders/:path*",
    "/my-orders/:path*",
    "/subscription/:path*",
    "/admin/:path*",
  ],
};
