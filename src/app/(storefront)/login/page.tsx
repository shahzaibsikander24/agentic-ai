import Link from "next/link";
import { AuthForm } from "@/components/account/AuthForm";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="Log in" description="Access your saved addresses and orders." />
      <Card>
        <AuthForm mode="login" />
        <p className="mt-4 text-sm text-stone-600">
          New here?{" "}
          <Link href="/register" className="font-semibold text-brand-700 hover:underline">
            Create an account
          </Link>
        </p>
      </Card>
    </div>
  );
}
