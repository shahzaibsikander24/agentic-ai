import { NextResponse } from "next/server";
import { getOrCreateCartId, route } from "@/lib/api";
import { getCart } from "@/lib/services/cart";

export async function GET() {
  return route(async () => {
    const cartId = await getOrCreateCartId();
    return NextResponse.json(getCart(cartId));
  });
}
