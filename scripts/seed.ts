import "dotenv/config";
import { getStore, resetStore } from "../src/lib/db/store";

async function main(): Promise<void> {
  resetStore();
  const store = getStore();
  console.log("Local demo data is ready.");
  console.log(`Restaurants: ${store.restaurants.length}`);
  console.log(`Food items: ${store.foodItems.length}`);
  console.log("Demo accounts:");
  console.log("  customer@example.com / Customer123!");
  console.log("  admin@example.com / Admin123!");
  console.log("Set DATABASE_URL and run migrations to use Neon Postgres in production.");
}

main().catch((error: unknown) => {
  console.error("Seed step failed:", error);
  process.exitCode = 1;
});
