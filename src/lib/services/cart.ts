import { getStore } from "@/lib/db/store";
import { ConflictError, NotFoundError, ValidationError } from "@/lib/errors";
import { getFoodItem } from "./catalog";
import type { Cart } from "@/types/domain";

export interface CartViewLine {
  id: string;
  foodItemId: string;
  name: string;
  quantity: number;
  unitPriceMinorUnits: number;
  lineTotalMinorUnits: number;
  unavailable: boolean;
  restaurantId: string;
}

export interface CartView {
  id: string;
  restaurantId?: string;
  lines: CartViewLine[];
  grandTotalMinorUnits: number;
}

function now(): string {
  return new Date().toISOString();
}

function ensureCart(cartId: string): Cart {
  const store = getStore();
  const existing = store.carts.find((cart) => cart.id === cartId);
  if (existing) return existing;
  const cart: Cart = { id: cartId, updatedAt: now() };
  store.carts.push(cart);
  return getStore().carts.find((candidate) => candidate.id === cartId) ?? cart;
}

function assertQuantity(quantity: number): void {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
    throw new ValidationError("Quantity must be between 1 and 50");
  }
}

export function getCart(cartId: string): CartView {
  const store = getStore();
  const cart = store.carts.find((candidate) => candidate.id === cartId);
  if (!cart) {
    return { id: cartId, lines: [], grandTotalMinorUnits: 0 };
  }

  const lines: CartViewLine[] = [];
  for (const line of store.cartLines.filter((candidate) => candidate.cartId === cartId)) {
    const item = store.foodItems.find((food) => food.id === line.foodItemId);
    if (!item) continue;
    lines.push({
      id: line.id,
      foodItemId: item.id,
      name: item.name,
      quantity: line.quantity,
      unitPriceMinorUnits: item.priceMinorUnits,
      lineTotalMinorUnits: item.priceMinorUnits * line.quantity,
      unavailable: !item.available,
      restaurantId: item.restaurantId,
    });
  }

  return {
    id: cart.id,
    restaurantId: cart.restaurantId,
    lines,
    grandTotalMinorUnits: lines.reduce(
      (total, line) => total + line.lineTotalMinorUnits,
      0,
    ),
  };
}

export function addToCart(
  cartId: string,
  foodItemId: string,
  quantity: number,
): CartView {
  assertQuantity(quantity);
  const item = getFoodItem(foodItemId);
  if (!item.available) {
    throw new ConflictError("This dish is currently unavailable");
  }

  const cart = ensureCart(cartId);
  if (cart.restaurantId && cart.restaurantId !== item.restaurantId) {
    throw new ConflictError("A cart can only contain items from one restaurant");
  }
  cart.restaurantId = item.restaurantId;
  cart.updatedAt = now();

  const store = getStore();
  const existing = store.cartLines.find(
    (line) => line.cartId === cartId && line.foodItemId === foodItemId,
  );
  if (existing) {
    const nextQuantity = existing.quantity + quantity;
    assertQuantity(nextQuantity);
    existing.quantity = nextQuantity;
  } else {
    store.cartLines.push({
      id: `cl_${Math.random().toString(36).slice(2, 10)}`,
      cartId,
      foodItemId,
      quantity,
      addedAt: now(),
    });
  }

  return getCart(cartId);
}

export function updateQuantity(
  cartId: string,
  lineId: string,
  quantity: number,
): CartView {
  assertQuantity(quantity);
  const line = getStore().cartLines.find(
    (candidate) => candidate.id === lineId && candidate.cartId === cartId,
  );
  if (!line) throw new NotFoundError("Cart line not found");
  line.quantity = quantity;
  const cart = ensureCart(cartId);
  cart.updatedAt = now();
  return getCart(cartId);
}

export function removeLine(cartId: string, lineId: string): CartView {
  const store = getStore();
  const index = store.cartLines.findIndex(
    (candidate) => candidate.id === lineId && candidate.cartId === cartId,
  );
  if (index === -1) throw new NotFoundError("Cart line not found");
  store.cartLines.splice(index, 1);
  const cart = ensureCart(cartId);
  cart.updatedAt = now();
  if (!store.cartLines.some((line) => line.cartId === cartId)) {
    cart.restaurantId = undefined;
  }
  return getCart(cartId);
}

export function clearCart(cartId: string): void {
  const store = getStore();
  store.cartLines = store.cartLines.filter((line) => line.cartId !== cartId);
  const cart = store.carts.find((candidate) => candidate.id === cartId);
  if (cart) {
    cart.restaurantId = undefined;
    cart.updatedAt = now();
  }
}
