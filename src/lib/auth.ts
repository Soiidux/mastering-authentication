import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db/index"; // your drizzle instance
import { nextCookies } from "better-auth/next-js";
import config from "../config";
export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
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
      maxAge: 60*5,
    }
  },
  plugins: [nextCookies()],
  database: drizzleAdapter(db, {
      provider: "pg", // or "mysql", "sqlite"
  }),
});

