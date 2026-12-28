import { getStore, newId } from "@/lib/db/store";
import { ConflictError, NotFoundError } from "@/lib/errors";
import type {
  AdminChangeRecord,
  Category,
  FoodItem,
  Restaurant,
  RestaurantStatus,
} from "@/types/domain";
import { recordAdminChange } from "./audit";

export function createRestaurant(
  adminId: string,
  input: { name: string; description?: string },
): Restaurant {
  const restaurant: Restaurant = {
    id: newId("r"),
    name: input.name,
    description: input.description ?? "",
    status: "active",
    createdAt: new Date().toISOString(),
  };
  getStore().restaurants.push(restaurant);
  recordAdminChange(adminId, "restaurant.created", restaurant.id);
  return restaurant;
}

export function setRestaurantStatus(
  adminId: string,
  restaurantId: string,
  status: RestaurantStatus,
): Restaurant {
  const restaurant = getStore().restaurants.find((item) => item.id === restaurantId);
  if (!restaurant) throw new NotFoundError("Restaurant not found");
  restaurant.status = status;
  recordAdminChange(adminId, "restaurant.status.updated", restaurantId);
  return restaurant;
}

export function createCategory(
  adminId: string,
  input: { restaurantId: string; name: string },
): Category {
  const store = getStore();
  if (!store.restaurants.some((item) => item.id === input.restaurantId)) {
    throw new NotFoundError("Restaurant not found");
  }
  const category: Category = {
    id: newId("c"),
    restaurantId: input.restaurantId,
    name: input.name,
    displayOrder:
      store.categories.filter((item) => item.restaurantId === input.restaurantId).length + 1,
  };
  store.categories.push(category);
  recordAdminChange(adminId, "category.created", category.id);
  return category;
}

export interface FoodItemInput {
  restaurantId: string;
  categoryId: string;
  name: string;
  description?: string;
  priceMinorUnits: number;
  available?: boolean;
}

export function createFoodItem(adminId: string, input: FoodItemInput): FoodItem {
  const store = getStore();
  const category = store.categories.find(
    (candidate) =>
      candidate.id === input.categoryId &&
      candidate.restaurantId === input.restaurantId,
  );
  if (!category) throw new ConflictError("Category does not belong to that restaurant");

  const item: FoodItem = {
    id: newId("f"),
    restaurantId: input.restaurantId,
    categoryId: input.categoryId,
    name: input.name,
    description: input.description ?? "",
    priceMinorUnits: input.priceMinorUnits,
    available: input.available ?? true,
    updatedAt: new Date().toISOString(),
  };
  store.foodItems.push(item);
  recordAdminChange(adminId, "food_item.created", item.id);
  return item;
}

export type FoodItemUpdate = Partial<Omit<FoodItemInput, "restaurantId">>;

export function updateFoodItem(
  adminId: string,
  itemId: string,
  input: FoodItemUpdate,
): FoodItem {
  const store = getStore();
  const item = store.foodItems.find((food) => food.id === itemId);
  if (!item) throw new NotFoundError("Food item not found");

  if (input.categoryId) {
    const category = store.categories.find(
      (candidate) =>
        candidate.id === input.categoryId &&
        candidate.restaurantId === item.restaurantId,
    );
    if (!category) throw new ConflictError("Category does not belong to that restaurant");
  }

  if (input.name !== undefined) item.name = input.name;
  if (input.description !== undefined) item.description = input.description;
  if (input.priceMinorUnits !== undefined) item.priceMinorUnits = input.priceMinorUnits;
  if (input.categoryId !== undefined) item.categoryId = input.categoryId;
  if (input.available !== undefined) item.available = input.available;
  item.updatedAt = new Date().toISOString();

  recordAdminChange(adminId, "food_item.updated", itemId);
  return item;
}

export function listCategories(): Category[] {
  return getStore().categories;
}

export function listFoodItems(): FoodItem[] {
  return getStore().foodItems;
}

export function listChangeRecords(): AdminChangeRecord[] {
  return [...getStore().adminChangeRecords];
}
