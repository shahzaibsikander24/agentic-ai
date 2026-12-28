import { redirect } from "next/navigation";
import { getCurrentAccount } from "@/lib/auth";
import { assertAdmin } from "@/lib/auth/roles";
import type { PublicAccount } from "@/types/domain";

export async function requirePageAccount(): Promise<PublicAccount> {
  const account = await getCurrentAccount();
  if (!account) redirect("/login");
  return account;
}

export async function requirePageAdmin(): Promise<PublicAccount> {
  const account = await requirePageAccount();
  try {
    assertAdmin(account);
  } catch {
    redirect("/");
  }
  return account;
}
