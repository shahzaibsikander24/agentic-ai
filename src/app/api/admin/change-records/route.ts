import { NextResponse } from "next/server";
import { requireAdmin, route } from "@/lib/api";
import { listChangeRecords } from "@/lib/services/admin-catalog";

export async function GET() {
  return route(async () => {
    await requireAdmin();
    return NextResponse.json(listChangeRecords());
  });
}
