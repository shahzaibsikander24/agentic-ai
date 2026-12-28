import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { searchDishes } from "@/lib/services/search";

export async function GET(request: Request) {
  return route(async () => {
    const query = new URL(request.url).searchParams.get("q") ?? "";
    return NextResponse.json(searchDishes(query));
  });
}
