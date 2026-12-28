export type RestaurantStatus = "active" | "closed";
export type AccountRole = "customer" | "admin";
export type OrderStatus =
  | "pending"
  | "preparing"
  | "out_for_delivery"
  | "delivered";
export type PaymentMethod =
  | "card_on_delivery"
  | "cash_on_delivery"
  | "wallet";

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  status: RestaurantStatus;
  createdAt: string;
}

export interface Category {
  id: string;
  restaurantId: string;
  name: string;
  displayOrder: number;
}

export interface FoodItem {
  id: string;
  restaurantId: string;
  categoryId: string;
  name: string;
  description: string;
  priceMinorUnits: number;
  available: boolean;
  updatedAt: string;
}

export interface Account {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  role: AccountRole;
  createdAt: string;
}

export type PublicAccount = Omit<Account, "passwordHash">;

export interface Address {
  id: string;
  accountId: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
  isServiced: boolean;
}

export interface AddressSnapshot {
  label: string;
  line1: string;
  line2?: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Cart {
  id: string;
  accountId?: string;
  restaurantId?: string;
  updatedAt: string;
}

export interface CartLine {
  id: string;
  cartId: string;
  foodItemId: string;
  quantity: number;
  addedAt: string;
}

export interface Order {
  id: string;
  accountId: string;
  idempotencyKey: string;
  restaurantId: string;
  addressSnapshot: AddressSnapshot;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  totalMinorUnits: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderLine {
  id: string;
  orderId: string;
  foodItemId: string;
  nameSnapshot: string;
  unitPriceMinorUnits: number;
  quantity: number;
  lineTotalMinorUnits: number;
}

export interface StatusEvent {
  id: string;
  orderId: string;
  fromStatus: OrderStatus | null;
  toStatus: OrderStatus;
  changedBy: string;
  occurredAt: string;
}

export interface AdminChangeRecord {
  id: string;
  adminId: string;
  action: string;
  targetId: string;
  occurredAt: string;
}
