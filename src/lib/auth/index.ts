import { cookies } from "next/headers";
import type { PublicAccount } from "@/types/domain";
import { UnauthorizedError } from "@/lib/errors";
import { getAccountById, toPublicAccount } from "@/lib/services/account";
import { assertAdmin } from "./roles";
import {
  createSessionToken,
  getAccountForToken,
  invalidateToken,
} from "./session";

export const SESSION_COOKIE = "session";

export async function createSession(accountId: string): Promise<void> {
  const token = createSessionToken(accountId);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) invalidateToken(token);
  jar.delete(SESSION_COOKIE);
}

export async function getCurrentAccount(): Promise<PublicAccount | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const accountId = getAccountForToken(token);
  if (!accountId) return null;
  const account = getAccountById(accountId);
  if (!account) return null;
  return toPublicAccount(account);
}

export async function requireAccount(): Promise<PublicAccount> {
  const account = await getCurrentAccount();
  if (!account) throw new UnauthorizedError();
  return account;
}

export async function requireAdmin(): Promise<PublicAccount> {
  const account = await requireAccount();
  assertAdmin(account);
  return account;
}
