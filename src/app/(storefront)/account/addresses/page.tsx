import Link from "next/link";
import { AddressManager } from "@/components/account/AddressManager";
import { PageHeader } from "@/components/ui/PageHeader";
import { readCartId } from "@/lib/api";
import { listAddresses } from "@/lib/services/address";
import { requirePageAccount } from "@/lib/page-auth";

export const dynamic = "force-dynamic";

export default async function AddressesPage() {
  const account = await requirePageAccount();
  const addresses = listAddresses(account.id);
  const cartId = await readCartId();
  const checkoutHref = cartId ? "/checkout" : "/cart";

  return (
    <div>
      <PageHeader
        title="Delivery addresses"
        description="Save and choose where your orders should arrive."
        action={
          <Link href={checkoutHref} className="text-sm font-semibold text-brand-700 hover:underline">
            Back to order
          </Link>
        }
      />
      <AddressManager initialAddresses={addresses} />
    </div>
  );
}
