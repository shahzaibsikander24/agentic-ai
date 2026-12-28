import { recordAdminChange } from "./audit";
import { advanceOrderStatus, listAllOrders } from "./order";
import type { Order, OrderStatus } from "@/types/domain";

export function listAllCustomerOrders(): Order[] {
  return listAllOrders();
}

export function advanceOrder(
  orderId: string,
  toStatus: OrderStatus,
  adminId: string,
): Order {
  const order = advanceOrderStatus(orderId, toStatus, adminId);
  recordAdminChange(adminId, "order.status.updated", orderId);
  return order;
}
