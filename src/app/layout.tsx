import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentAccount } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "Green Fork | Food Ordering & Delivery",
  description: "Browse restaurants, order food, and track delivery.",
};

const navLink =
  "rounded-md px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600";

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const account = await getCurrentAccount();

  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-1 px-4 py-3 sm:px-6 lg:px-8"
          >
            <Link href="/" className="mr-auto text-base font-bold text-brand-700">
              Green Fork
            </Link>
            <Link href="/restaurants" className={navLink}>
              Restaurants
            </Link>
            <Link href="/search" className={navLink}>
              Search
            </Link>
            <Link href="/cart" className={navLink}>
              Cart
            </Link>
            <Link href="/orders" className={navLink}>
              Orders
            </Link>
            {account ? (
              <>
                {account.role === "admin" ? (
                  <Link href="/admin/catalog" className={navLink}>
                    Admin
                  </Link>
                ) : null}
                <Link href="/account/profile" className={navLink}>
                  Profile
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className={navLink}>
                  Log in
                </Link>
                <Link href="/register" className={navLink}>
                  Register
                </Link>
              </>
            )}
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
        <footer className="border-t border-stone-200 bg-white py-6 text-center text-xs text-stone-500">
          Green Fork - built for every screen.
        </footer>
      </body>
    </html>
  );
}
