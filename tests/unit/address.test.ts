import { beforeEach, describe, expect, it } from "vitest";
import { resetStore } from "@/lib/db/store";
import {
  addAddress,
  deleteAddress,
  getAddressForOrder,
  listAddresses,
  updateAddress,
} from "@/lib/services/address";

const baseInput = {
  label: "New place",
  line1: "9 Garden Lane",
  city: "Springfield",
  postalCode: "12345",
  country: "US",
};

describe("address service", () => {
  beforeEach(() => resetStore());

  it("keeps exactly one default address", () => {
    addAddress("a1", baseInput);
    expect(listAddresses("a1").filter((address) => address.isDefault)).toHaveLength(1);

    addAddress("a1", { ...baseInput, label: "Preferred", isDefault: true });
    const defaults = listAddresses("a1").filter((address) => address.isDefault);
    expect(defaults).toHaveLength(1);
    expect(defaults[0]?.label).toBe("Preferred");
  });

  it("promotes another address when the default is deleted", () => {
    deleteAddress("a1", "addr1");
    const addresses = listAddresses("a1");
    expect(addresses).toHaveLength(1);
    expect(addresses[0]?.isDefault).toBe(true);
  });

  it("updates an address without changing its owner", () => {
    const updated = updateAddress("a1", "addr2", {
      ...baseInput,
      label: "Office",
      isDefault: true,
    });
    expect(updated.label).toBe("Office");
    expect(updated.accountId).toBe("a1");
    expect(listAddresses("a1").filter((address) => address.isDefault)).toHaveLength(1);
  });

  it("rejects unserviced addresses at checkout", () => {
    const address = addAddress("a1", { ...baseInput, country: "CA" });
    expect(address.isServiced).toBe(false);
    expect(() => getAddressForOrder("a1", address.id)).toThrow(/do not deliver/i);
  });
});
