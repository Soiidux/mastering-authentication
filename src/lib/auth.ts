import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db/index"; // your drizzle instance
import { nextCookies } from "better-auth/next-js";
import config from "../config";
import { sendVerificationEmail } from "@/lib/emails/verifyEmail";
import { sendPasswordResetEmail } from "@/lib/emails/passwordReset";

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendPasswordResetEmail({ name: user.name, email: user.email }, url);
    },
  },
  emailVerification: {
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendVerificationEmail({ name: user.name, email: user.email }, url);
    },
  },
  socialProviders: {
    github: {
      clientId: config.social.github.clientId,
      clientSecret: config.social.github.clientSecret,
    },
    discord: {
      clientId: config.social.discord.clientId,
      clientSecret: config.social.discord.clientSecret,
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
  plugins: [nextCookies()],
  database: drizzleAdapter(db, {
    provider: "pg", // or "mysql", "sqlite"
  }),
});
