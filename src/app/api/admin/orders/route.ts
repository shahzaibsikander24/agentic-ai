import { NextResponse } from "next/server";
import { requireAdmin, route } from "@/lib/api";
import { listAllCustomerOrders } from "@/lib/services/admin-orders";

export async function GET() {
  return route(async () => {
    await requireAdmin();
    return NextResponse.json(listAllCustomerOrders());
  });
}
