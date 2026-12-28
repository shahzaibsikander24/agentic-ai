"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import type { Address } from "@/types/domain";

export function AddressManager({
  initialAddresses,
}: {
  initialAddresses: Address[];
}) {
  const router = useRouter();
  const [addresses, setAddresses] = useState(initialAddresses);
  const [message, setMessage] = useState<string | null>(null);

  async function refreshList() {
    const response = await fetch("/api/account/addresses");
    if (response.ok) setAddresses((await response.json()) as Address[]);
    router.refresh();
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const response = await fetch("/api/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: String(form.get("label") ?? ""),
        line1: String(form.get("line1") ?? ""),
        line2: String(form.get("line2") ?? "") || undefined,
        city: String(form.get("city") ?? ""),
        postalCode: String(form.get("postalCode") ?? ""),
        country: String(form.get("country") ?? "US"),
        isDefault: form.get("isDefault") === "on",
      }),
    });
    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setMessage(data.error ?? "Could not save the address");
      return;
    }
    formElement.reset();
    await refreshList();
  }

  async function remove(addressId: string) {
    await fetch(`/api/account/addresses/${addressId}`, { method: "DELETE" });
    await refreshList();
  }

  async function makeDefault(address: Address) {
    const body: Address = { ...address, isDefault: true };
    await fetch(`/api/account/addresses/${address.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    await refreshList();
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form onSubmit={add} className="space-y-4">
        <Field label="Label" name="label" placeholder="Home" required />
        <Field label="Address line 1" name="line1" required />
        <Field label="Address line 2" name="line2" />
        <Field label="City" name="city" required />
        <Field label="Postal code" name="postalCode" required />
        <Field label="Country code" name="country" defaultValue="US" minLength={2} maxLength={2} required />
        <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
          <input type="checkbox" name="isDefault" className="h-5 w-5 accent-brand-600" />
          Use as default address
        </label>
        <Button type="submit">Save address</Button>
        {message ? (
          <p className="text-sm text-red-700" role="alert" aria-live="polite">
            {message}
          </p>
        ) : null}
      </form>

      <ul className="space-y-3">
        {addresses.length === 0 ? (
          <li className="text-sm text-stone-600">No saved addresses yet.</li>
        ) : null}
        {addresses.map((address) => (
          <li key={address.id}>
            <Card>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{address.label}</h3>
                {address.isDefault ? <Badge tone="info">Default</Badge> : null}
                {!address.isServiced ? <Badge tone="warning">Outside delivery area</Badge> : null}
              </div>
              <p className="mt-1 text-sm text-stone-600">
                {address.line1}
                {address.line2 ? `, ${address.line2}` : ""}
                <br />
                {address.city}, {address.postalCode}, {address.country}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {!address.isDefault ? (
                  <Button variant="secondary" onClick={() => void makeDefault(address)}>
                    Make default
                  </Button>
                ) : null}
                <Button variant="danger" onClick={() => void remove(address.id)}>
                  Delete
                </Button>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
