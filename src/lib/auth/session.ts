import { randomBytes } from "node:crypto";

interface SessionStore {
  tokens: Map<string, string>;
}

const globalForSessions = globalThis as unknown as { __foodSessions?: SessionStore };

function getSessionStore(): SessionStore {
  if (!globalForSessions.__foodSessions) {
    globalForSessions.__foodSessions = { tokens: new Map<string, string>() };
  }
  return globalForSessions.__foodSessions;
}

export function createSessionToken(accountId: string): string {
  const token = randomBytes(32).toString("hex");
  getSessionStore().tokens.set(token, accountId);
  return token;
}

export function getAccountForToken(token: string): string | null {
  return getSessionStore().tokens.get(token) ?? null;
}

export function invalidateToken(token: string): void {
  getSessionStore().tokens.delete(token);
}
