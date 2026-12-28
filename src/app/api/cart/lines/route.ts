import { NextResponse } from "next/server";
import { getOrCreateCartId, parseJson, route } from "@/lib/api";
import { cartAddSchema, parseOrThrow } from "@/lib/validation";
import { addToCart } from "@/lib/services/cart";

export async function POST(request: Request) {
  return route(async () => {
    const body = parseOrThrow(cartAddSchema, await parseJson(request));
    const cartId = await getOrCreateCartId();
    return NextResponse.json(addToCart(cartId, body.foodItemId, body.quantity));
  });
}
