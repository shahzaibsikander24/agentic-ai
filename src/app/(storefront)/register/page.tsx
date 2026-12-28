import Link from "next/link";
import { AuthForm } from "@/components/account/AuthForm";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="Create an account" description="Order faster with saved details." />
      <Card>
        <AuthForm mode="register" />
        <p className="mt-4 text-sm text-stone-600">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-brand-700 hover:underline">
            Log in
          </Link>
        </p>
      </Card>
    </div>
  );
}
