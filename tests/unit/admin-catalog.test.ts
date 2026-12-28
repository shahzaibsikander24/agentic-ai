import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import { getFoodItem } from "@/lib/services/catalog";
import {
  createCategory,
  createFoodItem,
  createRestaurant,
  listChangeRecords,
  setRestaurantStatus,
  updateFoodItem,
} from "@/lib/services/admin-catalog";

describe("admin catalog service", () => {
  beforeEach(() => resetStore());

  it("creates catalog entries with attributable change records", () => {
    const restaurant = createRestaurant("a2", { name: "Sunset Cafe" });
    const category = createCategory("a2", {
      restaurantId: restaurant.id,
      name: "Mains",
    });
    const item = createFoodItem("a2", {
      restaurantId: restaurant.id,
      categoryId: category.id,
      name: "Sunset Bowl",
      priceMinorUnits: 1250,
    });

    expect(item.available).toBe(true);
    const records = listChangeRecords();
    expect(records).toHaveLength(3);
    expect(records.every((record) => record.adminId === "a2")).toBe(true);
  });

  it("changes prices without rewriting the catalog snapshot of placed orders", () => {
    updateFoodItem("a2", "f1", { priceMinorUnits: 1899, available: false });
    const item = getFoodItem("f1");
    expect(item.priceMinorUnits).toBe(1899);
    expect(item.available).toBe(false);

    setRestaurantStatus("a2", "r1", "closed");
    expect(listChangeRecords().map((record) => record.action)).toContain(
      "restaurant.status.updated",
    );
  });
});
