import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { twoFactor } from "better-auth/plugins";
import { db } from "@/db";

export const auth = betterAuth({
  appName: "Waleed Portfolio",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "pg" }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true, // the only account is made with `npm run admin`
    minPasswordLength: 14,
  },
  session: {
    expiresIn: 60 * 60 * 12, // sign in again after 12 hours without use
    updateAge: 60 * 60,
  },
  rateLimit: {
    enabled: true,
    storage: "database", // memory is not shared between Vercel functions
    customRules: {
      "/sign-in/email": { window: 300, max: 5 },
      "/two-factor/*": { window: 300, max: 5 },
    },
  },
  plugins: [twoFactor(), nextCookies()], // nextCookies must stay last
});
