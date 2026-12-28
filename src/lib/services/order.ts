import { getStore, newId } from "@/lib/db/store";
import { ConflictError, NotFoundError, ValidationError } from "@/lib/errors";
import type {
  Order,
  OrderLine,
  OrderStatus,
  PaymentMethod,
  StatusEvent,
} from "@/types/domain";
import { getAddressForOrder, toAddressSnapshot } from "./address";
import { clearCart, getCart } from "./cart";
import { getFoodItem, getRestaurant } from "./catalog";
import { applyTransition, recordCreation } from "./order-status";

export interface CreateOrderInput {
  accountId: string;
  cartId: string;
  addressId: string;
  paymentMethod: PaymentMethod;
  idempotencyKey: string;
}

export interface OrderDetail {
  order: Order;
  lines: OrderLine[];
  events: StatusEvent[];
}

export function createOrder(input: CreateOrderInput): Order {
  if (input.idempotencyKey.trim().length < 8) {
    throw new ValidationError("A valid idempotency key is required");
  }

  const store = getStore();
  const existing = store.orders.find(
    (order) =>
      order.accountId === input.accountId &&
      order.idempotencyKey === input.idempotencyKey,
  );
  if (existing) return existing;

  const cart = getCart(input.cartId);
  if (cart.lines.length === 0) throw new ConflictError("The cart is empty");
  if (cart.lines.some((line) => line.unavailable)) {
    throw new ConflictError("The cart contains an unavailable item");
  }
  if (!cart.restaurantId) throw new ConflictError("The cart has no restaurant");
  const restaurant = getRestaurant(cart.restaurantId);
  if (restaurant.status !== "active") {
    throw new ConflictError("That restaurant is currently closed");
  }

  const address = getAddressForOrder(input.accountId, input.addressId);
  const lines: OrderLine[] = cart.lines.map((line) => {
    const item = getFoodItem(line.foodItemId);
    return {
      id: newId("ol"),
      orderId: "",
      foodItemId: item.id,
      nameSnapshot: item.name,
      unitPriceMinorUnits: item.priceMinorUnits,
      quantity: line.quantity,
      lineTotalMinorUnits: item.priceMinorUnits * line.quantity,
    };
  });
  const totalMinorUnits = lines.reduce(
    (total, line) => total + line.lineTotalMinorUnits,
    0,
  );
  const now = new Date().toISOString();

  const order: Order = {
    id: newId("ord"),
    accountId: input.accountId,
    idempotencyKey: input.idempotencyKey,
    restaurantId: restaurant.id,
    addressSnapshot: toAddressSnapshot(address),
    paymentMethod: input.paymentMethod,
    status: "pending",
    totalMinorUnits,
    createdAt: now,
    updatedAt: now,
  };

  store.orders.push(order);
  for (const line of lines) store.orderLines.push({ ...line, orderId: order.id });
  recordCreation(order, input.accountId);
  clearCart(input.cartId);
  return order;
}

export function listOrders(accountId: string): Order[] {
  return getStore()
    .orders.filter((order) => order.accountId === accountId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function listAllOrders(): Order[] {
  return [...getStore().orders];
}

export function findOrderById(orderId: string): Order | null {
  return getStore().orders.find((order) => order.id === orderId) ?? null;
}

export function getOrder(accountId: string, orderId: string): Order {
  const order = findOrderById(orderId);
  if (!order || order.accountId !== accountId) {
    throw new NotFoundError("Order not found");
  }
  return order;
}

export function getOrderDetail(accountId: string, orderId: string): OrderDetail {
  const order = getOrder(accountId, orderId);
  const store = getStore();
  return {
    order,
    lines: store.orderLines.filter((line) => line.orderId === orderId),
    events: store.statusEvents
      .filter((event) => event.orderId === orderId)
      .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt)),
  };
}

export function advanceOrderStatus(
  orderId: string,
  toStatus: OrderStatus,
  changedBy: string,
): Order {
  const order = findOrderById(orderId);
  if (!order) throw new NotFoundError("Order not found");
  applyTransition(order, toStatus, changedBy);
  return order;
}

export function getAdminOrderDetail(orderId: string): OrderDetail {
  const order = findOrderById(orderId);
  if (!order) throw new NotFoundError("Order not found");
  const store = getStore();
  return {
    order,
    lines: store.orderLines.filter((line) => line.orderId === orderId),
    events: store.statusEvents
      .filter((event) => event.orderId === orderId)
      .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt)),
  };
}
