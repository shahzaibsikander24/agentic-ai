import { NextResponse } from "next/server";
import { parseJson, requireAccount, route } from "@/lib/api";
import { addAddress, listAddresses } from "@/lib/services/address";
import { addressSchema, parseOrThrow } from "@/lib/validation";

export async function GET() {
  return route(async () => {
    const account = await requireAccount();
    return NextResponse.json(listAddresses(account.id));
  });
}

export async function POST(request: Request) {
  return route(async () => {
    const account = await requireAccount();
    const body = parseOrThrow(addressSchema, await parseJson(request));
    return NextResponse.json(addAddress(account.id, body), { status: 201 });
  });
}
