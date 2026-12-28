import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { listActiveRestaurants } from "@/lib/services/catalog";

export const dynamic = "force-dynamic";

export default function RestaurantsPage() {
  const restaurants = listActiveRestaurants();

  return (
    <div>
      <PageHeader
        title="Restaurants"
        description="Choose a restaurant to explore its menu and prices."
      />
      {restaurants.length === 0 ? (
        <EmptyState
          title="No restaurants are open"
          description="Please check back soon for new menus."
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <li key={restaurant.id}>
              <Card className="h-full">
                <h2 className="text-lg font-semibold">{restaurant.name}</h2>
                <p className="mt-1 text-sm text-stone-600">{restaurant.description}</p>
                <Link
                  href={`/restaurants/${restaurant.id}`}
                  className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  View menu
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
