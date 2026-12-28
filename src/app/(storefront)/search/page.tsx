import Link from "next/link";
import { SearchBar } from "@/components/restaurant/SearchBar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatMoney } from "@/lib/money";
import { searchDishes } from "@/lib/services/search";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const results = searchDishes(q);

  return (
    <div>
      <PageHeader title="Search dishes" description="Find a dish by name or description." />
      <div className="mb-6">
        <SearchBar defaultValue={q} />
      </div>
      {q.trim() === "" ? (
        <EmptyState title="Start with a search" description="Try a dish name or an ingredient." />
      ) : results.length === 0 ? (
        <EmptyState
          title="No dishes matched"
          description="Try another term or browse the restaurant menus."
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <li key={item.id}>
              <Card>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{item.name}</h2>
                  <Badge tone={item.available ? "success" : "warning"}>
                    {item.available ? "Available" : "Unavailable"}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-stone-600">{item.description}</p>
                <p className="mt-2 text-sm text-stone-500">{item.restaurantName}</p>
                <p className="mt-1 font-bold">{formatMoney(item.priceMinorUnits)}</p>
                <Link
                  href={`/restaurants/${item.restaurantId}`}
                  className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand-700 hover:underline"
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
