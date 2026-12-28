import { NextResponse } from "next/server";
import { parseJson, requireAdmin, route } from "@/lib/api";
import { createRestaurant } from "@/lib/services/admin-catalog";
import { listAllRestaurants } from "@/lib/services/catalog";
import { parseOrThrow, restaurantSchema } from "@/lib/validation";

export async function GET() {
  return route(async () => {
    await requireAdmin();
    return NextResponse.json(listAllRestaurants());
  });
}

export async function POST(request: Request) {
  return route(async () => {
    const admin = await requireAdmin();
    const body = parseOrThrow(restaurantSchema, await parseJson(request));
    return NextResponse.json(createRestaurant(admin.id, body), { status: 201 });
  });
}
