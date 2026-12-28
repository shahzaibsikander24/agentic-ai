"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { OrderStatus } from "@/types/domain";

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: "preparing",
  preparing: "out_for_delivery",
  out_for_delivery: "delivered",
};

export function AdminStatusControls({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const next = NEXT_STATUS[status];

  async function advance() {
    if (!next) return;
    setMessage(null);
    const response = await fetch(`/api/admin/orders/${orderId}/status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toStatus: next }),
    });
    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setMessage(data.error ?? "Could not advance the order");
      return;
    }
    router.refresh();
  }

  if (!next) return <span className="text-sm text-emerald-700">Complete</span>;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="secondary" onClick={() => void advance()}>
        Move to {next.replaceAll("_", " ")}
      </Button>
      {message ? <span className="text-xs text-red-700">{message}</span> : null}
    </div>
  );
}
