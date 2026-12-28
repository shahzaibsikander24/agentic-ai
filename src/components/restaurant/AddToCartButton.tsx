"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface AddToCartButtonProps {
  foodItemId: string;
  available: boolean;
}

export function AddToCartButton({ foodItemId, available }: AddToCartButtonProps) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function add() {
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch("/api/cart/lines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodItemId, quantity: 1 }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setMessage(data.error ?? "Could not add this dish");
        return;
      }
      router.push("/cart");
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <Button onClick={add} disabled={!available || busy}>
        {available ? (busy ? "Adding..." : "Add to cart") : "Unavailable"}
      </Button>
      {message ? (
        <p className="mt-1 text-xs text-red-700" role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
    </div>
  );
}
