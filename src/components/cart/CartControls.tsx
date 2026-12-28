"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface CartControlsProps {
  lineId: string;
  quantity: number;
}

export function CartControls({ lineId, quantity }: CartControlsProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function mutate(method: "PATCH" | "DELETE", nextQuantity?: number) {
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch(`/api/cart/lines/${lineId}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: nextQuantity ? JSON.stringify({ quantity: nextQuantity }) : undefined,
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setMessage(data.error ?? "Could not update the cart");
        return;
      }
      router.refresh();
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="sr-only" htmlFor={`qty-${lineId}`}>
        Quantity
      </label>
      <input
        id={`qty-${lineId}`}
        type="number"
        min={1}
        max={50}
        defaultValue={quantity}
        className="w-16 rounded-lg border border-stone-300 px-2 py-1 text-sm"
      />
      <Button
        variant="secondary"
        disabled={busy}
        onClick={() => {
          const input = document.getElementById(`qty-${lineId}`) as HTMLInputElement | null;
          void mutate("PATCH", Number(input?.value ?? quantity));
        }}
      >
        Update
      </Button>
      <Button variant="danger" disabled={busy} onClick={() => void mutate("DELETE")}>
        Remove
      </Button>
      {message ? (
        <p className="text-xs text-red-700" role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
    </div>
  );
}
