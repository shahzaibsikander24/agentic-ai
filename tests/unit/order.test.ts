import { beforeEach, describe, expect, it } from "vitest";
import { getStore, resetStore } from "@/lib/db/store";
import { updateFoodItem } from "@/lib/services/admin-catalog";
import { addToCart } from "@/lib/services/cart";
import {
  createOrder,
  getOrder,
  getOrderDetail,
  listOrders,
} from "@/lib/services/order";

const input = {
  accountId: "a1",
  cartId: "cart1",
  addressId: "addr1",
  paymentMethod: "wallet" as const,
  idempotencyKey: "key-12345678",
};

describe("order service", () => {
  beforeEach(() => resetStore());

  it("recomputes totals from catalog prices and snapshots them", () => {
    addToCart(input.cartId, "f1", 2);
    updateFoodItem("a2", "f1", { priceMinorUnits: 1999 });
    const order = createOrder(input);

    expect(order.totalMinorUnits).toBe(3998);
    const detail = getOrderDetail("a1", order.id);
    expect(detail.lines[0]?.unitPriceMinorUnits).toBe(1999);

    updateFoodItem("a2", "f1", { priceMinorUnits: 2499 });
    expect(getOrder("a1", order.id).totalMinorUnits).toBe(3998);
  });

  it("creates only one order for a repeated idempotency key", () => {
    addToCart(input.cartId, "f1", 1);
    const first = createOrder(input);
    const second = createOrder(input);
    expect(second.id).toBe(first.id);
    expect(listOrders("a1")).toHaveLength(1);
  });

  it("rejects an empty cart and items that became unavailable", () => {
    expect(() => createOrder(input)).toThrow(/empty/i);

    addToCart(input.cartId, "f1", 1);
    updateFoodItem("a2", "f1", { available: false });
    expect(() => createOrder(input)).toThrow(/unavailable/i);
  });

  it("records a creation status event", () => {
    addToCart(input.cartId, "f1", 1);
    const order = createOrder(input);
    const detail = getOrderDetail("a1", order.id);
    expect(detail.events).toHaveLength(1);
    expect(detail.events[0]).toMatchObject({ fromStatus: null, toStatus: "pending" });
    expect(getStore().orders).toHaveLength(1);
  });
});
