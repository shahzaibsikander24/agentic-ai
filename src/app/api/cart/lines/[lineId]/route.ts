import { NextResponse } from "next/server";
import { getOrCreateCartId, parseJson, route } from "@/lib/api";
import { cartUpdateSchema, parseOrThrow } from "@/lib/validation";
import { removeLine, updateQuantity } from "@/lib/services/cart";

interface Context {
  params: Promise<{ lineId: string }>;
}

export async function PATCH(request: Request, { params }: Context) {
  return route(async () => {
    const { lineId } = await params;
    const body = parseOrThrow(cartUpdateSchema, await parseJson(request));
    const cartId = await getOrCreateCartId();
    return NextResponse.json(updateQuantity(cartId, lineId, body.quantity));
  });
}

export async function DELETE(_request: Request, { params }: Context) {
  return route(async () => {
    const { lineId } = await params;
    const cartId = await getOrCreateCartId();
    return NextResponse.json(removeLine(cartId, lineId));
  });
}
