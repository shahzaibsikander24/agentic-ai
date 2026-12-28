import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import { assertAdmin } from "@/lib/auth/roles";
import { getStore } from "@/lib/db/store";
import { addToCart } from "@/lib/services/cart";
import { createOrder } from "@/lib/services/order";
import { advanceOrder, listAllCustomerOrders } from "@/lib/services/admin-orders";
import { listChangeRecords } from "@/lib/services/admin-catalog";

describe("admin order service", () => {
  beforeEach(() => resetStore());

  it("lists all customer orders and advances valid statuses", () => {
    addToCart("adminCart", "f1", 1);
    const order = createOrder({
      accountId: "a1",
      cartId: "adminCart",
      addressId: "addr1",
      paymentMethod: "wallet",
      idempotencyKey: "admin-key-1234",
    });

    expect(listAllCustomerOrders()).toHaveLength(1);
    const advanced = advanceOrder(order.id, "preparing", "a2");
    expect(advanced.status).toBe("preparing");
    expect(listChangeRecords().some((record) => record.action === "order.status.updated")).toBe(
      true,
    );
  });

  it("refuses admin capabilities for customer accounts", () => {
    const customer = getStore().accounts.find((account) => account.id === "a1");
    const admin = getStore().accounts.find((account) => account.id === "a2");
    expect(() => assertAdmin(customer ?? null)).toThrow(/admin/i);
    expect(() => assertAdmin(admin ?? null)).not.toThrow();
  });
});
