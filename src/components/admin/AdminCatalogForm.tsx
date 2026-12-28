"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import type { Category, FoodItem, Restaurant } from "@/types/domain";

interface AdminCatalogFormProps {
  restaurants: Restaurant[];
  categories: Category[];
  foodItems: FoodItem[];
}

export function AdminCatalogForm({
  restaurants,
  categories,
  foodItems,
}: AdminCatalogFormProps) {
  const router = useRouter();
  const [restaurantId, setRestaurantId] = useState(restaurants[0]?.id ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const categoriesForRestaurant = categories.filter(
    (category) => category.restaurantId === restaurantId,
  );

  async function submit(url: string, body: unknown, method = "POST") {
    setMessage(null);
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setMessage(data.error ?? "Could not save the change");
      return;
    }
    router.refresh();
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <h2 className="font-semibold">Add a restaurant</h2>
        <form
          className="mt-3 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void submit("/api/admin/restaurants", {
              name: String(form.get("name") ?? ""),
              description: String(form.get("description") ?? ""),
            });
          }}
        >
          <Field label="Name" id="restaurant-name" name="name" required />
          <Field label="Description" id="restaurant-description" name="description" />
          <Button type="submit">Create restaurant</Button>
        </form>
      </Card>

      <Card>
        <h2 className="font-semibold">Add a category</h2>
        <form
          className="mt-3 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void submit("/api/admin/categories", {
              restaurantId: String(form.get("restaurantId") ?? ""),
              name: String(form.get("name") ?? ""),
            });
          }}
        >
          <label htmlFor="category-restaurant" className="block text-sm font-medium">
            Restaurant
          </label>
          <select
            id="category-restaurant"
            name="restaurantId"
            value={restaurantId}
            onChange={(event) => setRestaurantId(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
          >
            {restaurants.map((restaurant) => (
              <option key={restaurant.id} value={restaurant.id}>
                {restaurant.name}
              </option>
            ))}
          </select>
          <Field label="Category name" id="category-name" name="name" required />
          <Button type="submit">Create category</Button>
        </form>
      </Card>

      <Card>
        <h2 className="font-semibold">Add a food item</h2>
        <form
          className="mt-3 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const categoryId = String(form.get("categoryId") ?? "");
            void submit("/api/admin/food-items", {
              restaurantId,
              categoryId,
              name: String(form.get("name") ?? ""),
              description: String(form.get("description") ?? ""),
              priceMinorUnits: Math.round(Number(form.get("price") ?? 0) * 100),
              available: true,
            });
          }}
        >
          <label htmlFor="food-category" className="block text-sm font-medium">
            Category
          </label>
          <select
            id="food-category"
            name="categoryId"
            className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
          >
            {categoriesForRestaurant.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <Field label="Name" id="food-name" name="name" required />
          <Field label="Description" id="food-description" name="description" />
          <Field label="Price" id="create-price" name="price" type="number" step="0.01" min="0.01" required />
          <Button type="submit">Create food item</Button>
        </form>
      </Card>

      <Card>
        <h2 className="font-semibold">Update a food item</h2>
        <form
          className="mt-3 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const itemId = String(form.get("itemId") ?? "");
            const price = Number(form.get("price") ?? 0);
            void submit(`/api/admin/food-items/${itemId}`, {
              ...(price > 0 ? { priceMinorUnits: Math.round(price * 100) } : {}),
              available: form.get("available") === "on",
            }, "PATCH");
          }}
        >
          <label htmlFor="item-select" className="block text-sm font-medium">
            Food item
          </label>
          <select
            id="item-select"
            name="itemId"
            className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
          >
            {foodItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <Field label="New price (optional)" id="new-price" name="price" type="number" step="0.01" min="0" />
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" name="available" defaultChecked className="h-5 w-5 accent-brand-600" />
            Available
          </label>
          <Button type="submit">Update item</Button>
        </form>
      </Card>

      {message ? (
        <p className="text-sm text-red-700 lg:col-span-2" role="alert" aria-live="polite">
          {message}
        </p>
      ) : null}
    </div>
  );
}
