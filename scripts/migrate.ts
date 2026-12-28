import "dotenv/config";
import { migrate } from "drizzle-orm/neon-http/migrator";
import { db, hasDatabase } from "../src/lib/db/client";

async function main(): Promise<void> {
  if (!hasDatabase || !db) {
    console.log("DATABASE_URL is not set; skipping migration. Local mode uses the in-memory store.");
    return;
  }
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("Migrations applied successfully.");
}

main().catch((error: unknown) => {
  console.error("Migration failed:", error);
  process.exitCode = 1;
});
