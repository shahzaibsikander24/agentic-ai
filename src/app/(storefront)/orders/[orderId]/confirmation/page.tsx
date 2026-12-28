import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusTimeline } from "@/components/order/StatusTimeline";
import { formatMoney } from "@/lib/money";
import { requirePageAccount } from "@/lib/page-auth";
import { getOrderDetail } from "@/lib/services/order";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export default async function ConfirmationPage({ params }: PageProps) {
  const account = await requirePageAccount();
  const { orderId } = await params;
  let detail;
  try {
    detail = getOrderDetail(account.id, orderId);
  } catch {
    notFound();
  }
  const { order, lines, events } = detail;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Order confirmation"
        description={`Order ${order.id} was placed successfully.`}
        action={
          <Link href="/orders" className="text-sm font-semibold text-brand-700 hover:underline">
            All orders
          </Link>
        }
      />
      <div className="space-y-5">
        <Card>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold">Current status</h2>
            <Badge tone={order.status === "delivered" ? "success" : "info"}>
              {order.status.replaceAll("_", " ")}
            </Badge>
          </div>
          <StatusTimeline events={events} />
        </Card>
        <Card>
          <h2 className="text-lg font-semibold">Items</h2>
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            {lines.map((line) => (
              <li key={line.id}>
                {line.quantity} x {line.nameSnapshot} — {formatMoney(line.lineTotalMinorUnits)}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xl font-bold">Total: {formatMoney(order.totalMinorUnits)}</p>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold">Delivery details</h2>
          <p className="mt-2 text-sm text-stone-600">
            {order.addressSnapshot.label} — {order.addressSnapshot.line1}
            {order.addressSnapshot.line2 ? `, ${order.addressSnapshot.line2}` : ""}, {" "}
            {order.addressSnapshot.city}, {order.addressSnapshot.postalCode},{" "}
            {order.addressSnapshot.country}
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Payment method: {order.paymentMethod.replaceAll("_", " ")}
          </p>
        </Card>
      </div>
    </div>
  );
}
