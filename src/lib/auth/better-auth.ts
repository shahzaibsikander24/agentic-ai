import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { env } from "@/lib/config/env";
import { db, hasDatabase } from "@/lib/db/client";

/**
 * Production-ready Better Auth configuration. The local in-memory fallback in
 * `src/lib/auth/index.ts` is used when DATABASE_URL is not configured so the
 * full journey can be demonstrated without external infrastructure.
 */
export const auth =
  hasDatabase && db
    ? betterAuth({
        database: drizzleAdapter(db, { provider: "pg" }),
        emailAndPassword: { enabled: true },
        secret: env.BETTER_AUTH_SECRET,
        baseURL: env.BETTER_AUTH_URL,
      })
    : null;
