import type { NextAuthConfig } from "next-auth"

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isDashboard = nextUrl.pathname.startsWith("/dashboard")
      const isClinic = nextUrl.pathname.startsWith("/clinic")
      const isAdmin = nextUrl.pathname.startsWith("/admin")

      if (isDashboard || isClinic || isAdmin) {
        if (isLoggedIn) return true
        return false // Redirect to login
      } else if (isLoggedIn && (nextUrl.pathname === "/login" || nextUrl.pathname === "/signup")) {
        // Logged in users shouldn't see login/signup
        return Response.redirect(new URL("/dashboard", nextUrl))
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token?.id) {
        session.user.id = token.id as string
        ;(session.user as any).role = token.role as any
      }
      return session
    },
  },
  providers: [], // Add empty providers to satisfy type
  session: { strategy: "jwt" },
} satisfies NextAuthConfig
