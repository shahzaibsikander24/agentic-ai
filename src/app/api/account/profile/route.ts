import { NextResponse } from "next/server";
import { parseJson, requireAccount, route } from "@/lib/api";
import { getPublicAccountById, updateProfile } from "@/lib/services/account";
import { parseOrThrow, profileSchema } from "@/lib/validation";

export async function GET() {
  return route(async () => {
    const account = await requireAccount();
    return NextResponse.json(getPublicAccountById(account.id));
  });
}

export async function PATCH(request: Request) {
  return route(async () => {
    const account = await requireAccount();
    const body = parseOrThrow(profileSchema, await parseJson(request));
    return NextResponse.json(updateProfile(account.id, body.displayName));
  });
}
