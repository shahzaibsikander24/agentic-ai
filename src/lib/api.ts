import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { requireAccount, requireAdmin } from "@/lib/auth";
import { toErrorResponse } from "@/lib/errors";

export function errorResponse(error: unknown): NextResponse {
  const { status, body } = toErrorResponse(error);
  return NextResponse.json(body, { status });
}

export async function route(handler: () => Promise<NextResponse>): Promise<NextResponse> {
  try {
    return await handler();
  } catch (error) {
    return errorResponse(error);
  }
}

export async function readCartId(): Promise<string | null> {
  const jar = await cookies();
  return jar.get("cart_id")?.value ?? null;
}

export async function getOrCreateCartId(): Promise<string> {
  const jar = await cookies();
  const existing = jar.get("cart_id")?.value;
  if (existing) return existing;
  const id = randomUUID();
  jar.set("cart_id", id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return id;
}

export async function parseJson<T>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw new Error("VALIDATION_ERROR: Request body must be valid JSON");
  }
}

export { requireAccount, requireAdmin };
