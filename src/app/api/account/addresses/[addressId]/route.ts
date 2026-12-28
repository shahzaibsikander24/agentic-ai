import { NextResponse } from "next/server";
import { parseJson, requireAccount, route } from "@/lib/api";
import { deleteAddress, updateAddress } from "@/lib/services/address";
import { addressSchema, parseOrThrow } from "@/lib/validation";

interface Context {
  params: Promise<{ addressId: string }>;
}

export async function PATCH(request: Request, { params }: Context) {
  return route(async () => {
    const account = await requireAccount();
    const { addressId } = await params;
    const body = parseOrThrow(addressSchema, await parseJson(request));
    return NextResponse.json(updateAddress(account.id, addressId, body));
  });
}

export async function DELETE(_request: Request, { params }: Context) {
  return route(async () => {
    const account = await requireAccount();
    const { addressId } = await params;
    deleteAddress(account.id, addressId);
    return new NextResponse(null, { status: 204 });
  });
}
