import { getStore, newId } from "@/lib/db/store";
import { ConflictError } from "@/lib/errors";
import type { Order, OrderStatus, StatusEvent } from "@/types/domain";

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  "pending",
  "preparing",
  "out_for_delivery",
  "delivered",
];

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  const fromIndex = ORDER_STATUS_FLOW.indexOf(from);
  return fromIndex >= 0 && ORDER_STATUS_FLOW.indexOf(to) === fromIndex + 1;
}

export function assertTransition(from: OrderStatus, to: OrderStatus): void {
  if (!canTransition(from, to)) {
    throw new ConflictError("That status change is not allowed");
  }
}

export function recordCreation(order: Order, changedBy: string): StatusEvent {
  const event: StatusEvent = {
    id: newId("evt"),
    orderId: order.id,
    fromStatus: null,
    toStatus: order.status,
    changedBy,
    occurredAt: new Date().toISOString(),
  };
  getStore().statusEvents.push(event);
  return event;
}

export function applyTransition(
  order: Order,
  to: OrderStatus,
  changedBy: string,
): StatusEvent {
  assertTransition(order.status, to);
  const from = order.status;
  order.status = to;
  order.updatedAt = new Date().toISOString();
  const event: StatusEvent = {
    id: newId("evt"),
    orderId: order.id,
    fromStatus: from,
    toStatus: to,
    changedBy,
    occurredAt: order.updatedAt,
  };
  getStore().statusEvents.push(event);
  return event;
}
