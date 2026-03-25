import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import NextAuth from "next-auth"
import { authConfig } from "./auth.config"

const { auth } = NextAuth(authConfig)

export async function middleware(request: NextRequest) {
  const session = await auth()
  const { pathname } = request.nextUrl

  const isDashboard = pathname.startsWith("/dashboard")
  const isClinic = pathname.startsWith("/clinic")
  const isAdmin = pathname.startsWith("/admin")
  const isAuth = pathname === "/login" || pathname === "/signup"

  if (!session) {
    if (isDashboard || isClinic || isAdmin) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
    return NextResponse.next()
  }

  if (isAuth && session) {
    const role = (session.user as any).role
    if (role === "PATIENT") return NextResponse.redirect(new URL("/dashboard", request.url))
    if (role === "DOCTOR") return NextResponse.redirect(new URL("/clinic", request.url))
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - logo.svg (logo file)
     * - public (public folder)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|logo.svg|public|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.svg).*)",
  ],
}
