import { env } from "@/lib/config/env";
import { getStore } from "@/lib/db/store";
import { ConflictError, NotFoundError } from "@/lib/errors";
import type { Address, AddressSnapshot } from "@/types/domain";

export type AddressInput = Pick<
  Address,
  "label" | "line1" | "line2" | "city" | "postalCode" | "country"
> & { isDefault?: boolean };

function isServiced(country: string): boolean {
  return country.toUpperCase() === env.DEFAULT_DELIVERY_COUNTRY.toUpperCase();
}

function ensureOwned(accountId: string, addressId: string): Address {
  const address = getStore().addresses.find(
    (candidate) => candidate.id === addressId && candidate.accountId === accountId,
  );
  if (!address) throw new NotFoundError("Address not found");
  return address;
}

export function listAddresses(accountId: string): Address[] {
  return getStore().addresses.filter((address) => address.accountId === accountId);
}

export function addAddress(accountId: string, input: AddressInput): Address {
  const store = getStore();
  const addresses = listAddresses(accountId);
  const makeDefault = input.isDefault === true || addresses.length === 0;
  if (makeDefault) {
    for (const address of addresses) address.isDefault = false;
  }

  const address: Address = {
    id: `addr_${Math.random().toString(36).slice(2, 10)}`,
    accountId,
    label: input.label,
    line1: input.line1,
    line2: input.line2,
    city: input.city,
    postalCode: input.postalCode,
    country: input.country.toUpperCase(),
    isDefault: makeDefault,
    isServiced: isServiced(input.country),
  };
  store.addresses.push(address);
  return address;
}

export function updateAddress(
  accountId: string,
  addressId: string,
  input: AddressInput,
): Address {
  const address = ensureOwned(accountId, addressId);
  const wasDefault = address.isDefault;

  Object.assign(address, {
    label: input.label,
    line1: input.line1,
    line2: input.line2,
    city: input.city,
    postalCode: input.postalCode,
    country: input.country.toUpperCase(),
    isServiced: isServiced(input.country),
  });

  if (input.isDefault === true) {
    for (const other of listAddresses(accountId)) {
      if (other.id !== address.id) other.isDefault = false;
    }
    address.isDefault = true;
  } else if (wasDefault && input.isDefault === false) {
    const replacement = listAddresses(accountId).find(
      (other) => other.id !== address.id,
    );
    if (replacement) {
      replacement.isDefault = true;
      address.isDefault = false;
    }
  }

  return address;
}

export function deleteAddress(accountId: string, addressId: string): void {
  const store = getStore();
  const index = store.addresses.findIndex(
    (candidate) => candidate.id === addressId && candidate.accountId === accountId,
  );
  if (index === -1) throw new NotFoundError("Address not found");
  const [removed] = store.addresses.splice(index, 1);

  if (removed?.isDefault) {
    const replacement = listAddresses(accountId)[0];
    if (replacement) replacement.isDefault = true;
  }
}

export function getAddressForOrder(accountId: string, addressId: string): Address {
  const address = ensureOwned(accountId, addressId);
  if (!address.isServiced) {
    throw new ConflictError("We do not deliver to that address");
  }
  return address;
}

export function toAddressSnapshot(address: Address): AddressSnapshot {
  return {
    label: address.label,
    line1: address.line1,
    line2: address.line2,
    city: address.city,
    postalCode: address.postalCode,
    country: address.country,
  };
}
