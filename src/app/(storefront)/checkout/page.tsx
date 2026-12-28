import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckoutForm } from "@/components/order/CheckoutForm";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { readCartId } from "@/lib/api";
import { requirePageAccount } from "@/lib/page-auth";
import { formatMoney } from "@/lib/money";
import { listAddresses } from "@/lib/services/address";
import { getCart } from "@/lib/services/cart";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const account = await requirePageAccount();
  const cartId = await readCartId();
  const cart = cartId ? getCart(cartId) : { lines: [], grandTotalMinorUnits: 0 };
  if (cart.lines.length === 0) redirect("/cart");
  if (cart.lines.some((line) => line.unavailable)) redirect("/cart");

  const addresses = listAddresses(account.id);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Checkout" description="Confirm your delivery details and order." />
      <div className="space-y-5">
        <Card>
          <h2 className="text-lg font-semibold">Items</h2>
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            {cart.lines.map((line) => (
              <li key={line.id}>
                {line.quantity} x {line.name} — {formatMoney(line.lineTotalMinorUnits)}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-lg font-bold">Total: {formatMoney(cart.grandTotalMinorUnits)}</p>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Delivery and payment</h2>
          <CheckoutForm addresses={addresses} totalMinorUnits={cart.grandTotalMinorUnits} />
          <Link
            href="/account/addresses"
            className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline"
          >
            Add or edit an address
          </Link>
        </Card>
      </div>
    </div>
  );
}
