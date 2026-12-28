import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 px-5 py-10 text-white sm:px-10 sm:py-14">
        <h1 className="max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">
          Great food, delivered to your door.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-brand-50 sm:text-base">
          Discover local restaurants, find your favorite dishes, and follow your
          order from the kitchen to your table.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/restaurants"
            className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Browse restaurants
          </Link>
          <Link
            href="/search"
            className="inline-flex min-h-11 items-center rounded-lg ring-1 ring-white px-5 py-2 text-sm font-semibold text-white hover:bg-white/10"
          >
            Search dishes
          </Link>
        </div>
      </section>
      <PageHeader
        title="How it works"
        description="A simple journey that works on phones, tablets, laptops, and desktops."
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <h2 className="font-semibold">1. Explore</h2>
          <p className="mt-1 text-sm text-stone-600">
            Open a restaurant menu and check prices and availability.
          </p>
        </Card>
        <Card>
          <h2 className="font-semibold">2. Order</h2>
          <p className="mt-1 text-sm text-stone-600">
            Build a cart, sign in, and choose where to deliver.
          </p>
        </Card>
        <Card>
          <h2 className="font-semibold">3. Track</h2>
          <p className="mt-1 text-sm text-stone-600">
            Watch your order move through every stage to delivery.
          </p>
        </Card>
      </div>
    </div>
  );
}
