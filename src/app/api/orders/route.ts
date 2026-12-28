import { NextResponse } from "next/server";
import { parseJson, readCartId, requireAccount, route } from "@/lib/api";
import { createOrder, listOrders } from "@/lib/services/order";
import { orderSchema, parseOrThrow } from "@/lib/validation";

export async function GET() {
  return route(async () => {
    const account = await requireAccount();
    return NextResponse.json(listOrders(account.id));
  });
}

export async function POST(request: Request) {
  return route(async () => {
    const account = await requireAccount();
    const body = parseOrThrow(orderSchema, await parseJson(request));
    const idempotencyKey = request.headers.get("Idempotency-Key") ?? "";
    const cartId = (await readCartId()) ?? "missing-cart";
    const order = createOrder({
      accountId: account.id,
      cartId,
      addressId: body.addressId,
      paymentMethod: body.paymentMethod,
      idempotencyKey,
    });
    return NextResponse.json(order, { status: 201 });
  });
}
