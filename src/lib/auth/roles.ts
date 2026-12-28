import { ForbiddenError } from "@/lib/errors";
import type { PublicAccount } from "@/types/domain";

export function assertAdmin(
  account: PublicAccount | null | undefined,
): asserts account is PublicAccount {
  if (!account || account.role !== "admin") {
    throw new ForbiddenError("Admin access is required for this action");
  }
}
