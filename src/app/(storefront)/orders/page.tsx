import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatMoney } from "@/lib/money";
import { requirePageAccount } from "@/lib/page-auth";
import { getRestaurant } from "@/lib/services/catalog";
import { listOrders } from "@/lib/services/order";
import type { OrderStatus } from "@/types/domain";

export const dynamic = "force-dynamic";

const toneFor: Record<OrderStatus, "neutral" | "success" | "warning" | "info"> = {
  pending: "warning",
  preparing: "info",
  out_for_delivery: "info",
  delivered: "success",
};

export default async function OrdersPage() {
  const account = await requirePageAccount();
  const orders = listOrders(account.id);

  return (
    <div>
      <PageHeader title="Your orders" description="Follow each order from kitchen to doorstep." />
      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="Browse a restaurant and place your first order."
        />
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => {
            let restaurantName = "Restaurant";
            try {
              restaurantName = getRestaurant(order.restaurantId).name;
            } catch {
              restaurantName = "Restaurant";
            }
            return (
              <li key={order.id}>
                <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold">{restaurantName}</h2>
                      <Badge tone={toneFor[order.status]}>
                        {order.status.replaceAll("_", " ")}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-stone-600">
                      {new Date(order.createdAt).toLocaleString()} · {formatMoney(order.totalMinorUnits)}
                    </p>
                  </div>
                  <Link
                    href={`/orders/${order.id}/confirmation`}
                    className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    View details
                  </Link>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
