import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import { addToCart } from "@/lib/services/cart";
import {
  advanceOrderStatus,
  createOrder,
  getOrder,
  getOrderDetail,
} from "@/lib/services/order";
import {
  applyTransition,
  assertTransition,
  canTransition,
  ORDER_STATUS_FLOW,
} from "@/lib/services/order-status";

const orderInput = {
  accountId: "a1",
  cartId: "cartStatus",
  addressId: "addr1",
  paymentMethod: "cash_on_delivery" as const,
  idempotencyKey: "status-key-1234",
};

describe("order status flow", () => {
  beforeEach(() => resetStore());

  it("allows only the next forward transition", () => {
    expect(ORDER_STATUS_FLOW).toEqual([
      "pending",
      "preparing",
      "out_for_delivery",
      "delivered",
    ]);
    expect(canTransition("pending", "preparing")).toBe(true);
    expect(canTransition("pending", "delivered")).toBe(false);
    expect(canTransition("delivered", "preparing")).toBe(false);
    expect(() => assertTransition("preparing", "out_for_delivery")).not.toThrow();
  });

  it("rejects skipped and backwards transitions for real orders", () => {
    addToCart(orderInput.cartId, "f1", 1);
    const order = createOrder(orderInput);

    expect(() => advanceOrderStatus(order.id, "delivered", "a2")).toThrow(/not allowed/i);
    expect(getOrder("a1", order.id).status).toBe("pending");

    advanceOrderStatus(order.id, "preparing", "a2");
    expect(getOrder("a1", order.id).status).toBe("preparing");
    expect(() => advanceOrderStatus(order.id, "pending", "a2")).toThrow(/not allowed/i);

    const detail = getOrderDetail("a1", order.id);
    expect(detail.events.map((event) => event.toStatus)).toEqual([
      "pending",
      "preparing",
    ]);
  });

  it("appends timestamped events when applying a transition", () => {
    addToCart(orderInput.cartId, "f2", 1);
    const order = createOrder(orderInput);
    const event = applyTransition(order, "preparing", "a2");
    expect(event.fromStatus).toBe("pending");
    expect(event.changedBy).toBe("a2");
    expect(Number.isNaN(Date.parse(event.occurredAt))).toBe(false);
  });
});
