import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { requirePageAdmin } from "@/lib/page-auth";

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const admin = await requirePageAdmin();

  return (
    <div>
      <PageHeader
        title="Admin dashboard"
        description={`Signed in as ${admin.displayName}`}
      />
      <nav aria-label="Admin navigation" className="mb-6 flex flex-wrap gap-2">
        <Link
          href="/admin/catalog"
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-stone-700 ring-1 ring-stone-300 hover:bg-stone-100"
        >
          Catalog
        </Link>
        <Link
          href="/admin/orders"
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-stone-700 ring-1 ring-stone-300 hover:bg-stone-100"
        >
          Orders
        </Link>
      </nav>
      {children}
    </div>
  );
}
