import { NextResponse } from "next/server";
import { parseJson, requireAdmin, route } from "@/lib/api";
import { advanceOrder } from "@/lib/services/admin-orders";
import { parseOrThrow, statusSchema } from "@/lib/validation";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ orderId: string }> },
) {
  return route(async () => {
    const admin = await requireAdmin();
    const { orderId } = await params;
    const body = parseOrThrow(statusSchema, await parseJson(request));
    const order = advanceOrder(orderId, body.toStatus, admin.id);
    return NextResponse.json(order);
  });
}
