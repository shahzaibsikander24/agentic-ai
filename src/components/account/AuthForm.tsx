"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({ mode }: AuthFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const displayName = String(form.get("displayName") ?? "");

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isRegister ? { email, password, displayName } : { email, password }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setMessage(data.error ?? "Could not complete the request");
        return;
      }
      window.location.href = isRegister ? "/account/profile" : "/orders";
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      {isRegister ? (
        <Field label="Display name" name="displayName" required autoComplete="name" />
      ) : null}
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field
        label="Password"
        name="password"
        type="password"
        required
        minLength={isRegister ? 12 : 1}
        autoComplete={isRegister ? "new-password" : "current-password"}
        hint={isRegister ? "At least 12 characters." : undefined}
      />
      <Button type="submit" disabled={busy}>
        {busy ? "Please wait..." : isRegister ? "Create account" : "Log in"}
      </Button>
      {message ? (
        <p className="text-sm text-red-700" role="alert" aria-live="polite">
          {message}
        </p>
      ) : null}
    </form>
  );
}
