import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { getMenu } from "@/lib/services/catalog";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ restaurantId: string }> },
) {
  return route(async () => {
    const { restaurantId } = await params;
    return NextResponse.json(getMenu(restaurantId));
  });
}
