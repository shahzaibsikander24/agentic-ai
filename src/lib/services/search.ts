import { getStore } from "@/lib/db/store";
import type { FoodItem } from "@/types/domain";

export interface SearchResult extends FoodItem {
  restaurantName: string;
}

export function searchDishes(query: string): SearchResult[] {
  const term = query.trim().toLowerCase();
  if (!term) return [];

  const store = getStore();
  const results: SearchResult[] = [];

  for (const item of store.foodItems) {
    const restaurant = store.restaurants.find(
      (candidate) =>
        candidate.id === item.restaurantId && candidate.status === "active",
    );
    if (!restaurant) continue;
    const matchesName = item.name.toLowerCase().includes(term);
    const matchesDescription = item.description.toLowerCase().includes(term);
    if (matchesName || matchesDescription) {
      results.push({ ...item, restaurantName: restaurant.name });
    }
  }

  return results;
}
