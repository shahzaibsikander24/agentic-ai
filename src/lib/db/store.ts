import { randomUUID } from "node:crypto";
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { hashPassword } from "@/lib/auth/password";
import type {
  Account,
  Address,
  AdminChangeRecord,
  Cart,
  CartLine,
  Category,
  FoodItem,
  Order,
  OrderLine,
  Restaurant,
  StatusEvent,
} from "@/types/domain";

export interface DatabaseState {
  restaurants: Restaurant[];
  categories: Category[];
  foodItems: FoodItem[];
  accounts: Account[];
  addresses: Address[];
  carts: Cart[];
  cartLines: CartLine[];
  orders: Order[];
  orderLines: OrderLine[];
  statusEvents: StatusEvent[];
  adminChangeRecords: AdminChangeRecord[];
}

const CREATED_AT = "2026-12-21T09:00:00.000Z";

function createInitialState(): DatabaseState {
  const restaurants: Restaurant[] = [
    {
      id: "r1",
      name: "Green Fork Bistro",
      description: "Fresh, colorful food with a modern twist.",
      status: "active",
      createdAt: CREATED_AT,
    },
  ];

  const categories: Category[] = [
    { id: "c1", restaurantId: "r1", name: "Mains", displayOrder: 1 },
    { id: "c2", restaurantId: "r1", name: "Drinks", displayOrder: 2 },
  ];

  const foodItems: FoodItem[] = [
    {
      id: "f1",
      restaurantId: "r1",
      categoryId: "c1",
      name: "Margherita Pizza",
      description: "Tomato, mozzarella, and fresh basil.",
      priceMinorUnits: 1299,
      available: true,
      updatedAt: CREATED_AT,
    },
    {
      id: "f2",
      restaurantId: "r1",
      categoryId: "c1",
      name: "Chicken Burrito",
      description: "Grilled chicken, rice, beans, and salsa.",
      priceMinorUnits: 1099,
      available: true,
      updatedAt: CREATED_AT,
    },
    {
      id: "f3",
      restaurantId: "r1",
      categoryId: "c1",
      name: "Greek Salad",
      description: "Cucumber, tomato, olives, and feta.",
      priceMinorUnits: 899,
      available: true,
      updatedAt: CREATED_AT,
    },
    {
      id: "f4",
      restaurantId: "r1",
      categoryId: "c2",
      name: "Lemonade",
      description: "House-made lemonade with mint.",
      priceMinorUnits: 299,
      available: true,
      updatedAt: CREATED_AT,
    },
    {
      id: "f5",
      restaurantId: "r1",
      categoryId: "c1",
      name: "Soup of the Day",
      description: "A rotating seasonal soup.",
      priceMinorUnits: 499,
      available: false,
      updatedAt: CREATED_AT,
    },
  ];

  const accounts: Account[] = [
    {
      id: "a1",
      email: "customer@example.com",
      passwordHash: hashPassword("Customer123!"),
      displayName: "Casey Customer",
      role: "customer",
      createdAt: CREATED_AT,
    },
    {
      id: "a2",
      email: "admin@example.com",
      passwordHash: hashPassword("Admin123!"),
      displayName: "Avery Admin",
      role: "admin",
      createdAt: CREATED_AT,
    },
  ];

  const addresses: Address[] = [
    {
      id: "addr1",
      accountId: "a1",
      label: "Home",
      line1: "12 Main Street",
      city: "Springfield",
      postalCode: "12345",
      country: "US",
      isDefault: true,
      isServiced: true,
    },
    {
      id: "addr2",
      accountId: "a1",
      label: "Work",
      line1: "500 Market Road",
      city: "Springfield",
      postalCode: "12345",
      country: "US",
      isDefault: false,
      isServiced: true,
    },
  ];

  return {
    restaurants,
    categories,
    foodItems,
    accounts,
    addresses,
    carts: [],
    cartLines: [],
    orders: [],
    orderLines: [],
    statusEvents: [],
    adminChangeRecords: [],
  };
}

const storePath =
  process.env.LOCAL_STORE_PATH ?? join(process.cwd(), ".data", "local-store.json");
const lockPath = `${storePath}.lock`;
const useFileStore = process.env.NODE_ENV !== "test" && !process.env.VITEST;
const globalForStore = globalThis as unknown as { __foodStore?: DatabaseState };
const requiredKeys: (keyof DatabaseState)[] = [
  "restaurants",
  "categories",
  "foodItems",
  "accounts",
  "addresses",
  "carts",
  "cartLines",
  "orders",
  "orderLines",
  "statusEvents",
  "adminChangeRecords",
];

type PathSegment = string | number | { id: string };
type StorePath = PathSegment[];

const mutatingArrayMethods = new Set([
  "push",
  "pop",
  "shift",
  "unshift",
  "splice",
  "sort",
  "reverse",
  "fill",
  "copyWithin",
]);

function sleepSync(milliseconds: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
}

function acquireLock(): void {
  mkdirSync(dirname(storePath), { recursive: true });
  const deadline = Date.now() + 10_000;

  for (;;) {
    try {
      const descriptor = openSync(lockPath, "wx");
      closeSync(descriptor);
      return;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      try {
        if (Date.now() - statSync(lockPath).mtimeMs > 10_000) {
          unlinkSync(lockPath);
        }
      } catch {
        // Another worker removed the lock between our attempts.
      }
      if (Date.now() > deadline) {
        throw new Error("Timed out waiting for the local store lock");
      }
      sleepSync(5);
    }
  }
}

function releaseLock(): void {
  try {
    unlinkSync(lockPath);
  } catch {
    // The lock is best-effort cleanup; stale locks are removed by acquireLock.
  }
}

function writeState(state: DatabaseState): void {
  mkdirSync(dirname(storePath), { recursive: true });
  const temporaryPath = `${storePath}.${process.pid}.tmp`;
  writeFileSync(temporaryPath, JSON.stringify(state), "utf8");
  renameSync(temporaryPath, storePath);
}

function readState(): DatabaseState {
  try {
    const parsed = JSON.parse(readFileSync(storePath, "utf8")) as DatabaseState;
    if (parsed && requiredKeys.every((key) => Array.isArray(parsed[key]))) {
      return parsed;
    }
  } catch {
    // Fall through to a fresh local store.
  }
  return createInitialState();
}

function ensureInitialState(): void {
  if (existsSync(storePath)) return;
  acquireLock();
  try {
    if (!existsSync(storePath)) writeState(createInitialState());
  } finally {
    releaseLock();
  }
}

function resolvePath(state: DatabaseState, path: StorePath): unknown {
  let current: unknown = state;
  for (const segment of path) {
    if (current === null || current === undefined) return undefined;
    if (typeof segment === "object" && "id" in segment) {
      if (!Array.isArray(current)) return undefined;
      current = current.find(
        (item: unknown) =>
          item !== null &&
          typeof item === "object" &&
          "id" in item &&
          String((item as { id: unknown }).id) === segment.id,
      );
    } else if (Array.isArray(current)) {
      current = current[segment as number];
    } else {
      current = (current as Record<string, unknown>)[String(segment)];
    }
  }
  return current;
}

function selectorFor(item: unknown, index: number): PathSegment {
  if (item !== null && typeof item === "object" && "id" in item) {
    return { id: String((item as { id: unknown }).id) };
  }
  return index;
}

function withTransaction<T>(operation: (state: DatabaseState) => T): T {
  if (!useFileStore) {
    if (!globalForStore.__foodStore) {
      globalForStore.__foodStore = createInitialState();
    }
    return operation(globalForStore.__foodStore);
  }

  acquireLock();
  try {
    const state = readState();
    const result = operation(state);
    writeState(state);
    return result;
  } finally {
    releaseLock();
  }
}

function wrapValue(value: unknown, path: StorePath): unknown {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return createArrayProxy(value, path);
  return createObjectProxy(value as Record<string, unknown>, path);
}

function wrapArrayResult(value: unknown, path: StorePath): unknown {
  if (Array.isArray(value)) {
    return value.map((item, index) =>
      wrapValue(item, [...path, selectorFor(item, index)]),
    );
  }
  if (value !== null && typeof value === "object") {
    return wrapValue(value, [...path, selectorFor(value, 0)]);
  }
  return value;
}

function createObjectProxy(
  target: Record<string, unknown>,
  path: StorePath,
): Record<string, unknown> {
  return new Proxy(target, {
    get(object, property, receiver) {
      if (property === "__foodStorePath") return path;
      if (typeof property === "symbol") return Reflect.get(object, property, receiver);
      return wrapValue(Reflect.get(object, property, receiver), [...path, property]);
    },
    set(_object, property, value) {
      return withTransaction((state) => {
        const parent = resolvePath(state, path);
        if (parent === null || typeof parent !== "object") {
          throw new Error(`Cannot update missing store path: ${path.join(".")}`);
        }
        (parent as Record<string, unknown>)[String(property)] = value;
        return true;
      });
    },
    deleteProperty(_object, property) {
      return withTransaction((state) => {
        const parent = resolvePath(state, path);
        if (parent === null || typeof parent !== "object") {
          throw new Error(`Cannot delete from missing store path: ${path.join(".")}`);
        }
        return delete (parent as Record<string, unknown>)[String(property)];
      });
    },
  });
}

function createArrayProxy(target: unknown[], path: StorePath): unknown[] {
  return new Proxy(target, {
    get(array, property, receiver) {
      if (property === "__foodStorePath") return path;
      if (property === Symbol.iterator) {
        return function* iterate(): Generator<unknown> {
          const current = useFileStore
            ? resolvePath(readState(), path)
            : resolvePath(globalForStore.__foodStore as DatabaseState, path);
          if (!Array.isArray(current)) return;
          for (let index = 0; index < current.length; index += 1) {
            yield wrapValue(current[index], [...path, selectorFor(current[index], index)]);
          }
        };
      }
      if (typeof property === "symbol") return Reflect.get(array, property, receiver);

      const key = String(property);
      if (mutatingArrayMethods.has(key)) {
        return (...args: unknown[]) =>
          withTransaction((state) => {
            const current = resolvePath(state, path);
            if (!Array.isArray(current)) {
              throw new Error(`Cannot mutate missing store path: ${path.join(".")}`);
            }
            return (current as unknown as Record<string, (...values: unknown[]) => unknown>)[
              key
            ]!(...args);
          });
      }

      if (useFileStore) {
        const current = resolvePath(readState(), path);
        if (!Array.isArray(current)) return undefined;
        const value = (current as unknown as Record<string, unknown>)[key];
        if (typeof value === "function") {
          return (...args: unknown[]) => {
            const fresh = resolvePath(readState(), path);
            if (!Array.isArray(fresh)) return undefined;
            const result = (
              fresh as unknown as Record<string, (...values: unknown[]) => unknown>
            )[key]!(...args);
            return wrapArrayResult(result, path);
          };
        }
        return wrapValue(value, [...path, key]);
      }

      const value = Reflect.get(array, property, receiver);
      if (typeof value === "function") {
        return (...args: unknown[]) => {
          const result = (value as (...values: unknown[]) => unknown).apply(array, args);
          return wrapArrayResult(result, path);
        };
      }
      return wrapValue(value, [...path, key]);
    },
    set(_array, property, value) {
      return withTransaction((state) => {
        const current = resolvePath(state, path);
        if (!Array.isArray(current)) {
          throw new Error(`Cannot update missing store path: ${path.join(".")}`);
        }
        (current as unknown as Record<string, unknown>)[String(property)] = value;
        return true;
      });
    },
    deleteProperty(_array, property) {
      return withTransaction((state) => {
        const current = resolvePath(state, path);
        if (!Array.isArray(current)) {
          throw new Error(`Cannot delete from missing store path: ${path.join(".")}`);
        }
        return delete (current as unknown as Record<string, unknown>)[String(property)];
      });
    },
  });
}

if (useFileStore) {
  ensureInitialState();
}

export function getStore(): DatabaseState {
  if (!useFileStore) {
    if (!globalForStore.__foodStore) {
      globalForStore.__foodStore = createInitialState();
    }
    return globalForStore.__foodStore;
  }

  return createObjectProxy(
    readState() as unknown as Record<string, unknown>,
    [],
  ) as unknown as DatabaseState;
}

export function resetStore(): void {
  const initial = createInitialState();
  if (useFileStore) {
    withTransaction((state) => {
      for (const key of requiredKeys) {
        (state as unknown as Record<string, unknown>)[key] = (initial as unknown as Record<
          string,
          unknown
        >)[key];
      }
    });
  } else {
    globalForStore.__foodStore = initial;
  }
}

export function newId(prefix: string): string {
  return `${prefix}_${randomUUID().replace(/-/g, "").slice(0, 12)}`;
}
