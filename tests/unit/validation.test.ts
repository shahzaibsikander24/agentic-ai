import { describe, expect, it, vi } from "vitest";
import { AppError, toErrorResponse, ValidationError } from "@/lib/errors";
import { logInfo } from "@/lib/logging";
import {
  addressSchema,
  parseOrThrow,
  registrationSchema,
} from "@/lib/validation";

describe("boundary validation and error handling", () => {
  it("rejects invalid registration and address values", () => {
    expect(
      registrationSchema.safeParse({
        email: "not-an-email",
        password: "short",
        displayName: "Name",
      }).success,
    ).toBe(false);

    expect(
      addressSchema.safeParse({
        label: "Home",
        line1: "1 Road",
        city: "Town",
        postalCode: "12345",
        country: "USA",
      }).success,
    ).toBe(false);
  });

  it("maps known and unknown errors without leaking internals", () => {
    expect(toErrorResponse(new ValidationError("Bad input")).status).toBe(400);
    expect(toErrorResponse(new Error("database password=secret")).body).toEqual({
      error: "Unable to complete the request",
      code: "INTERNAL_ERROR",
    });
    expect(() => parseOrThrow(addressSchema, {})).toThrow(AppError);
  });

  it("redacts personal data from structured logs", () => {
    const spy = vi.spyOn(console, "info").mockImplementation(() => undefined);
    logInfo("test event", {
      email: "customer@example.com",
      password: "secret",
      orderId: "ord_1",
    });
    const output = String(spy.mock.calls[0]?.[0] ?? "");
    expect(output).toContain("[REDACTED]");
    expect(output).toContain("ord_1");
    expect(output).not.toContain("customer@example.com");
    spy.mockRestore();
  });
});
