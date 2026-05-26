import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await prisma.user.findUnique({ where: { email } });
          if (!user) return null;
          
          // In a real app, use bcrypt to compare passwords
          // For this example, we'll assume the password matches if it's the one in DB
          // TODO: Implement bcrypt comparison
          const passwordsMatch = password === user.password;

          if (passwordsMatch) return user;
        }

        return null;
      },
    }),
  ],
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith("/admin");
      const isLoginPage = nextUrl.pathname === "/admin/login";

      if (isOnAdmin) {
        if (isLoginPage) {
          if (isLoggedIn) return Response.redirect(new URL("/admin/dashboard", nextUrl));
          return true; // Giriş sayfasına her zaman izin ver
        }
        if (isLoggedIn) return true;
        return false; // Giriş yapılmamışsa login'e yönlendir
      }
      return true;
    },
  },
});
