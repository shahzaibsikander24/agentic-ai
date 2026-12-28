import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import { setRestaurantStatus } from "@/lib/services/admin-catalog";
import { getMenu, listActiveRestaurants } from "@/lib/services/catalog";

describe("catalog service", () => {
  beforeEach(() => resetStore());

  it("lists only active restaurants", () => {
    expect(listActiveRestaurants()).toHaveLength(1);
    setRestaurantStatus("a2", "r1", "closed");
    expect(listActiveRestaurants()).toHaveLength(0);
  });

  it("groups menu items by category and exposes availability", () => {
    const menu = getMenu("r1");
    expect(menu.sections.map((section) => section.category.name)).toEqual([
      "Mains",
      "Drinks",
    ]);
    expect(menu.sections[0]?.items.some((item) => item.id === "f5" && !item.available)).toBe(true);
  });
});
