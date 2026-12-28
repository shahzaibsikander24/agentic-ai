import { getStore } from "@/lib/db/store";
import { ConflictError, UnauthorizedError } from "@/lib/errors";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import type { Account, PublicAccount } from "@/types/domain";

export function toPublicAccount(account: Account): PublicAccount {
  const { passwordHash, ...publicAccount } = account;
  void passwordHash;
  return publicAccount;
}

export function register(input: {
  email: string;
  password: string;
  displayName: string;
}): PublicAccount {
  const store = getStore();
  const email = input.email.trim().toLowerCase();
  if (store.accounts.some((account) => account.email === email)) {
    throw new ConflictError("An account with that email already exists");
  }

  const account: Account = {
    id: `a_${Math.random().toString(36).slice(2, 10)}`,
    email,
    passwordHash: hashPassword(input.password),
    displayName: input.displayName,
    role: "customer",
    createdAt: new Date().toISOString(),
  };
  store.accounts.push(account);
  return toPublicAccount(account);
}

export function authenticate(email: string, password: string): PublicAccount {
  const normalizedEmail = email.trim().toLowerCase();
  const account = getStore().accounts.find((candidate) => candidate.email === normalizedEmail);
  if (!account || !verifyPassword(password, account.passwordHash)) {
    throw new UnauthorizedError("Invalid email or password");
  }
  return toPublicAccount(account);
}

export function getAccountById(accountId: string): Account | null {
  return getStore().accounts.find((account) => account.id === accountId) ?? null;
}

export function getPublicAccountById(accountId: string): PublicAccount | null {
  const account = getAccountById(accountId);
  return account ? toPublicAccount(account) : null;
}

export function updateProfile(accountId: string, displayName: string): PublicAccount {
  const account = getAccountById(accountId);
  if (!account) throw new UnauthorizedError();
  account.displayName = displayName;
  return toPublicAccount(account);
}
