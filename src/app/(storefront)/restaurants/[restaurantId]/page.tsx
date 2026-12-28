import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/restaurant/AddToCartButton";
import { AvailabilityNotice } from "@/components/restaurant/AvailabilityNotice";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatMoney } from "@/lib/money";
import { getMenu } from "@/lib/services/catalog";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function MenuPage({ params }: PageProps) {
  const { restaurantId } = await params;
  let menu;
  try {
    menu = getMenu(restaurantId);
  } catch {
    notFound();
  }

  return (
    <div>
      <Link href="/restaurants" className="text-sm font-medium text-brand-700 hover:underline">
        ← All restaurants
      </Link>
      <PageHeader
        title={menu.restaurant.name}
        description={menu.restaurant.description}
        action={
          <Link href="/cart" className="text-sm font-semibold text-brand-700 hover:underline">
            View cart
          </Link>
        }
      />
      {menu.sections.length === 0 ? (
        <p className="text-sm text-stone-600">No menu items are available yet.</p>
      ) : (
        <div className="space-y-7">
          {menu.sections.map((section) => (
            <section key={section.category.id} aria-labelledby={`category-${section.category.id}`}>
              <h2
                id={`category-${section.category.id}`}
                className="mb-3 text-xl font-semibold text-stone-900"
              >
                {section.category.name}
              </h2>
              {section.items.length === 0 ? (
                <p className="text-sm text-stone-600">No items in this category.</p>
              ) : (
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <Card className="flex h-full flex-col">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold">{item.name}</h3>
                          <Badge tone={item.available ? "success" : "warning"}>
                            {item.available ? "Available" : "Unavailable"}
                          </Badge>
                        </div>
                        <p className="mt-1 flex-1 text-sm text-stone-600">{item.description}</p>
                        <p className="mt-3 text-base font-bold text-stone-900">
                          {formatMoney(item.priceMinorUnits)}
                        </p>
                        <div className="mt-3">
                          <AddToCartButton
                            foodItemId={item.id}
                            available={item.available}
                          />
                          <AvailabilityNotice available={item.available} />
                        </div>
                      </Card>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
