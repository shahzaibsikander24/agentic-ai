import { NextResponse } from "next/server";
import { parseJson, requireAdmin, route } from "@/lib/api";
import { updateFoodItem } from "@/lib/services/admin-catalog";
import { foodItemUpdateSchema, parseOrThrow } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ itemId: string }> },
) {
  return route(async () => {
    const admin = await requireAdmin();
    const { itemId } = await params;
    const body = parseOrThrow(foodItemUpdateSchema, await parseJson(request));
    return NextResponse.json(updateFoodItem(admin.id, itemId, body));
  });
}
