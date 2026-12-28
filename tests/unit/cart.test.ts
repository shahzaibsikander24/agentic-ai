import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import {
  createCategory,
  createFoodItem,
  createRestaurant,
} from "@/lib/services/admin-catalog";
import { addToCart, getCart, removeLine, updateQuantity } from "@/lib/services/cart";

describe("cart service", () => {
  beforeEach(() => resetStore());

  it("adds items and computes line and grand totals", () => {
    addToCart("cart1", "f1", 2);
    const cart = addToCart("cart1", "f4", 1);
    expect(cart.lines).toHaveLength(2);
    expect(cart.grandTotalMinorUnits).toBe(1299 * 2 + 299);
  });

  it("updates quantities and removes lines", () => {
    addToCart("cart1", "f1", 2);
    const lineId = getCart("cart1").lines[0]?.id ?? "";
    const updated = updateQuantity("cart1", lineId, 1);
    expect(updated.grandTotalMinorUnits).toBe(1299);
    const removed = removeLine("cart1", lineId);
    expect(removed.lines).toHaveLength(0);
    expect(removed.grandTotalMinorUnits).toBe(0);
  });

  it("rejects unavailable items and mixed-restaurant carts", () => {
    expect(() => addToCart("cart1", "f5", 1)).toThrow(/unavailable/i);

    const restaurant = createRestaurant("a2", { name: "Second Kitchen" });
    const category = createCategory("a2", {
      restaurantId: restaurant.id,
      name: "Sides",
    });
    const item = createFoodItem("a2", {
      restaurantId: restaurant.id,
      categoryId: category.id,
      name: "Fries",
      priceMinorUnits: 399,
    });
    addToCart("cart2", "f1", 1);
    expect(() => addToCart("cart2", item.id, 1)).toThrow(/one restaurant/i);
  });
});
