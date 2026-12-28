import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().optional().default(""),
  BETTER_AUTH_SECRET: z.string().default("local-development-secret-change-me"),
  BETTER_AUTH_URL: z.string().default("http://localhost:3000"),
  DEFAULT_DELIVERY_COUNTRY: z.string().length(2).default("US"),
});

export const env = envSchema.parse(process.env);

export const hasDatabase = env.DATABASE_URL.length > 0;
