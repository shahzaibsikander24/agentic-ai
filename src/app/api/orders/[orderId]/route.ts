import { NextResponse } from "next/server";
import { requireAccount, route } from "@/lib/api";
import { getOrderDetail } from "@/lib/services/order";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderId: string }> },
) {
  return route(async () => {
    const account = await requireAccount();
    const { orderId } = await params;
    return NextResponse.json(getOrderDetail(account.id, orderId));
  });
}
