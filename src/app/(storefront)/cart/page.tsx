import Link from "next/link";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { readCartId } from "@/lib/api";
import { getCurrentAccount } from "@/lib/auth";
import { formatMoney } from "@/lib/money";
import { getCart } from "@/lib/services/cart";

export const dynamic = "force-dynamic";

export default async function CartPage() {
  const cartId = await readCartId();
  const cart = cartId ? getCart(cartId) : { id: "empty", lines: [], grandTotalMinorUnits: 0 };
  const account = await getCurrentAccount();

  return (
    <div>
      <PageHeader title="Your cart" description="Review your items before checkout." />
      {cart.lines.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Browse a restaurant and add a dish to get started."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card>
            <ul>
              {cart.lines.map((line) => (
                <CartLineItem key={line.id} line={line} />
              ))}
            </ul>
          </Card>
          <Card className="h-fit">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <p className="mt-3 text-2xl font-bold">{formatMoney(cart.grandTotalMinorUnits)}</p>
            {cart.lines.some((line) => line.unavailable) ? (
              <p className="mt-2 text-sm text-amber-700">
                Remove unavailable items before checkout.
              </p>
            ) : null}
            <div className="mt-4">
              {account ? (
                <Link
                  href="/checkout"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Continue to checkout
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Log in to order
                </Link>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
