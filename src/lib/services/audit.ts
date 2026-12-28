import { getStore, newId } from "@/lib/db/store";

export function recordAdminChange(
  adminId: string,
  action: string,
  targetId: string,
): void {
  getStore().adminChangeRecords.push({
    id: newId("chg"),
    adminId,
    action,
    targetId,
    occurredAt: new Date().toISOString(),
  });
}
