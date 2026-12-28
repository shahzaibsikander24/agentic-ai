import { NextResponse } from "next/server";
import { parseJson, requireAdmin, route } from "@/lib/api";
import { createFoodItem } from "@/lib/services/admin-catalog";
import { foodItemSchema, parseOrThrow } from "@/lib/validation";

export async function POST(request: Request) {
  return route(async () => {
    const admin = await requireAdmin();
    const body = parseOrThrow(foodItemSchema, await parseJson(request));
    return NextResponse.json(createFoodItem(admin.id, body), { status: 201 });
  });
}
