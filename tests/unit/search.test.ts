import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import { searchDishes } from "@/lib/services/search";

describe("search service", () => {
  beforeEach(() => resetStore());

  it("matches dish names and descriptions", () => {
    expect(searchDishes("pizza").map((item) => item.id)).toEqual(["f1"]);
    expect(searchDishes("basil").map((item) => item.id)).toEqual(["f1"]);
  });

  it("returns an empty list for no match or empty input", () => {
    expect(searchDishes("nothing-matches")).toEqual([]);
    expect(searchDishes("   ")).toEqual([]);
  });

  it("includes the restaurant name with each result", () => {
    expect(searchDishes("lemonade")[0]?.restaurantName).toBe("Green Fork Bistro");
  });
});
