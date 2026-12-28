import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { env } from "@/lib/config/env";
import * as schema from "./schema";

const connectionString = env.DATABASE_URL;

export const hasDatabase = connectionString.length > 0;

export const db = hasDatabase
  ? drizzle(neon(connectionString), { schema })
  : null;
