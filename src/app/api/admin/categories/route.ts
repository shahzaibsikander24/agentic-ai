import { NextResponse } from "next/server";
import { parseJson, requireAdmin, route } from "@/lib/api";
import { createCategory } from "@/lib/services/admin-catalog";
import { categorySchema, parseOrThrow } from "@/lib/validation";

export async function POST(request: Request) {
  return route(async () => {
    const admin = await requireAdmin();
    const body = parseOrThrow(categorySchema, await parseJson(request));
    return NextResponse.json(createCategory(admin.id, body), { status: 201 });
  });
}
