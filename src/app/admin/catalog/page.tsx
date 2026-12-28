import { AdminCatalogForm } from "@/components/admin/AdminCatalogForm";
import { Card } from "@/components/ui/Card";
import { listCategories, listChangeRecords, listFoodItems } from "@/lib/services/admin-catalog";
import { listAllRestaurants } from "@/lib/services/catalog";

export const dynamic = "force-dynamic";

export default function AdminCatalogPage() {
  const restaurants = listAllRestaurants();
  const categories = listCategories();
  const foodItems = listFoodItems();
  const changes = listChangeRecords();

  return (
    <div className="space-y-6">
      <AdminCatalogForm
        restaurants={restaurants}
        categories={categories}
        foodItems={foodItems}
      />
      <Card>
        <h2 className="text-lg font-semibold">Recent catalog changes</h2>
        {changes.length === 0 ? (
          <p className="mt-2 text-sm text-stone-600">No changes recorded yet.</p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            {changes.slice(-10).reverse().map((change) => (
              <li key={change.id}>
                {change.action} · {change.targetId} · {new Date(change.occurredAt).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
