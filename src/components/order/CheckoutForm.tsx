"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatMoney } from "@/lib/money";
import type { Address, PaymentMethod } from "@/types/domain";

interface CheckoutFormProps {
  addresses: Address[];
  totalMinorUnits: number;
}

export function CheckoutForm({ addresses, totalMinorUnits }: CheckoutFormProps) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const idempotencyKey =
      globalThis.crypto?.randomUUID?.() ?? `key-${Date.now()}-${Math.random()}`;

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          addressId: String(form.get("addressId") ?? ""),
          paymentMethod: String(form.get("paymentMethod") ?? "") as PaymentMethod,
        }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setMessage(data.error ?? "Could not place the order");
        return;
      }
      const order = (await response.json()) as { id: string };
      router.push(`/orders/${order.id}/confirmation`);
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const servicedAddresses = addresses.filter((address) => address.isServiced);

  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <div>
        <label htmlFor="addressId" className="block text-sm font-medium text-stone-700">
          Delivery address
        </label>
        <select
          id="addressId"
          name="addressId"
          required
          className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
        >
          {servicedAddresses.map((address) => (
            <option key={address.id} value={address.id}>
              {address.label} - {address.line1}, {address.city}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="paymentMethod" className="block text-sm font-medium text-stone-700">
          Payment method
        </label>
        <select
          id="paymentMethod"
          name="paymentMethod"
          required
          defaultValue="card_on_delivery"
          className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm"
        >
          <option value="card_on_delivery">Card on delivery</option>
          <option value="cash_on_delivery">Cash on delivery</option>
          <option value="wallet">Wallet</option>
        </select>
      </div>

      <p className="text-lg font-semibold">Total: {formatMoney(totalMinorUnits)}</p>
      <Button type="submit" disabled={busy || servicedAddresses.length === 0}>
        {busy ? "Placing order..." : "Place order"}
      </Button>
      {servicedAddresses.length === 0 ? (
        <p className="text-sm text-amber-700">
          Add a delivery address in your account before checking out.
        </p>
      ) : null}
      {message ? (
        <p className="text-sm text-red-700" role="alert" aria-live="polite">
          {message}
        </p>
      ) : null}
    </form>
  );
}
