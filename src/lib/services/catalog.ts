import { getStore } from "@/lib/db/store";
import { NotFoundError } from "@/lib/errors";
import type { Category, FoodItem, Restaurant } from "@/types/domain";

export interface MenuSection {
  category: Category;
  items: FoodItem[];
}

export interface Menu {
  restaurant: Restaurant;
  sections: MenuSection[];
}

export function listActiveRestaurants(): Restaurant[] {
  return getStore().restaurants.filter((restaurant) => restaurant.status === "active");
}

export function listAllRestaurants(): Restaurant[] {
  return getStore().restaurants;
}

export function getRestaurant(restaurantId: string): Restaurant {
  const restaurant = getStore().restaurants.find((item) => item.id === restaurantId);
  if (!restaurant) throw new NotFoundError("Restaurant not found");
  return restaurant;
}

export function getMenu(restaurantId: string): Menu {
  const restaurant = getRestaurant(restaurantId);
  const store = getStore();
  const categories = store.categories
    .filter((category) => category.restaurantId === restaurantId)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    restaurant,
    sections: categories.map((category) => ({
      category,
      items: store.foodItems.filter((item) => item.categoryId === category.id),
    })),
  };
}

export function getFoodItem(foodItemId: string): FoodItem {
  const item = getStore().foodItems.find((food) => food.id === foodItemId);
  if (!item) throw new NotFoundError("Food item not found");
  return item;
}
