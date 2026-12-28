import Link from "next/link";
import { LogoutButton } from "@/components/account/LogoutButton";
import { ProfileForm } from "@/components/account/ProfileForm";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { requirePageAccount } from "@/lib/page-auth";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const account = await requirePageAccount();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Your profile" description="Manage your account details." />
      <Card className="space-y-5">
        <div>
          <p className="text-xs uppercase tracking-wide text-stone-500">Email</p>
          <p className="text-sm font-medium text-stone-800">{account.email}</p>
        </div>
        <ProfileForm displayName={account.displayName} />
        <div className="flex flex-wrap gap-3 border-t border-stone-200 pt-4">
          <Link
            href="/account/addresses"
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Manage addresses
          </Link>
          <LogoutButton />
        </div>
      </Card>
    </div>
  );
}
