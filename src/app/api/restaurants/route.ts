import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { listActiveRestaurants } from "@/lib/services/catalog";

export async function GET() {
  return route(async () => NextResponse.json(listActiveRestaurants()));
}
