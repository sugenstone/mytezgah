import type { NextAuthConfig } from "next-auth";

// Edge-compatible auth config (no DB/Node.js-only imports)
export const authConfig = {
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" as const },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isLoginPage = nextUrl.pathname === "/admin/login";
      const isAdminPath = nextUrl.pathname.startsWith("/admin");

      if (isAdminPath && !isLoginPage) {
        return isLoggedIn;
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    session({ session, token }) {
      if (session.user) (session.user as { id?: string }).id = token.id as string;
      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
