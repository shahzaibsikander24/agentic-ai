import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import {
  authenticate,
  getPublicAccountById,
  register,
  updateProfile,
} from "@/lib/services/account";

describe("account service", () => {
  beforeEach(() => resetStore());

  it("registers and authenticates a customer", () => {
    const account = register({
      email: "New.User@Example.com",
      password: "StrongPassword123",
      displayName: "New User",
    });
    expect(account.email).toBe("new.user@example.com");
    expect(account.role).toBe("customer");
    expect("passwordHash" in account).toBe(false);
    expect(authenticate("new.user@example.com", "StrongPassword123").id).toBe(account.id);
  });

  it("rejects duplicate emails and bad credentials", () => {
    expect(() =>
      register({
        email: "customer@example.com",
        password: "StrongPassword123",
        displayName: "Duplicate",
      }),
    ).toThrow(/already exists/i);
    expect(() => authenticate("customer@example.com", "wrong")).toThrow(/invalid/i);
  });

  it("updates only the signed-in profile", () => {
    const updated = updateProfile("a1", "Casey Updated");
    expect(updated.displayName).toBe("Casey Updated");
    expect(getPublicAccountById("a1")?.displayName).toBe("Casey Updated");
  });
});
