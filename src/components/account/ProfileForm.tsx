"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

export function ProfileForm({ displayName }: { displayName: string }) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayName: String(form.get("displayName") ?? "") }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setMessage(data.error ?? "Could not save the profile");
        return;
      }
      setMessage("Profile saved.");
      router.refresh();
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      <Field label="Display name" name="displayName" defaultValue={displayName} required />
      <Button type="submit" disabled={busy}>
        {busy ? "Saving..." : "Save profile"}
      </Button>
      {message ? (
        <p className="text-sm text-emerald-700" role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
    </form>
  );
}
