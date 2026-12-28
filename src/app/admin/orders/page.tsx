import { AdminStatusControls } from "@/components/admin/AdminStatusControls";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { getStore } from "@/lib/db/store";
import { formatMoney } from "@/lib/money";
import { listChangeRecords } from "@/lib/services/admin-catalog";
import { listAllCustomerOrders } from "@/lib/services/admin-orders";

export const dynamic = "force-dynamic";

export default function AdminOrdersPage() {
  const orders = listAllCustomerOrders();
  const accounts = getStore().accounts;
  const changes = listChangeRecords();

  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-xl font-semibold">All customer orders</h2>
        {orders.length === 0 ? (
          <Card>
            <p className="text-sm text-stone-600">No orders have been placed yet.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => {
              const customer = accounts.find((account) => account.id === order.accountId);
              return (
                <Card key={order.id}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{order.id}</h3>
                        <Badge tone={order.status === "delivered" ? "success" : "info"}>
                          {order.status.replaceAll("_", " ")}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-stone-600">
                        {customer?.displayName ?? "Customer"} · {formatMoney(order.totalMinorUnits)} ·{" "}
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        Deliver to {order.addressSnapshot.line1}, {order.addressSnapshot.city}
                      </p>
                    </div>
                    <AdminStatusControls orderId={order.id} status={order.status} />
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <Card>
        <h2 className="text-lg font-semibold">Admin change log</h2>
        {changes.length === 0 ? (
          <p className="mt-2 text-sm text-stone-600">No changes recorded yet.</p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            {changes.slice(-20).reverse().map((change) => (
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
