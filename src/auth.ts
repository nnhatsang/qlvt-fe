import { JWT } from "next-auth/jwt";
// src/app/auth.ts
import NextAuth, { DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";


declare module "next-auth" {
  interface User {
    // Những gì authorize() trả về
    _id?: string;
    accessToken?: string;
    email?: string | null;
    name?: string | null;
    image?: string | null;
  }

  interface Session {
    user: {
      _id?: string;
      accessToken?: string;
      // name, email, image có sẵn trong DefaultSession
    } & DefaultSession["user"];
    accessToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    _id?: string;
    accessToken?: string;
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) return null;

        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          const responseData = await res.json();

          if (!res.ok || !responseData.data) {
            console.error("Login failed:", responseData.message);
            return null;
          }

          const { user, accessToken } = responseData.data;

          // TypeScript sẽ tự hiểu object này khớp với User trong file .d.ts
          return {
            id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            accessToken: accessToken,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      // Fix lỗi 'unknown is not assignable to string'
      // Bằng cách ép kiểu nhẹ nhàng (as string)
      if (token) {
        session.accessToken = token.accessToken as string;
        // session.user._id = token._id as string;
        // session.user.email = token.email as string;
      }
      return session;
    },
  },
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
});

