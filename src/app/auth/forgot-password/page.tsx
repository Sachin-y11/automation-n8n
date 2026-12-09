"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { FormEvent, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authClient.requestPasswordReset({
        email,
        redirectTo: new URL("/auth/reset-password", window.location.origin).href,
      });

      if (result.error) {
        setError(result.error.message || "Unable to request a reset link.");
        return;
      }

      setSent(true);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to request a reset link.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[390px]">
      <p className="text-sm font-medium text-orange-600">Account recovery</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Forgot your password?
      </h1>
      <p className="mt-3 text-sm leading-6 text-zinc-500">
        Enter your account email and we&apos;ll send a link to reset your
        password.
      </p>

      {sent ? (
        <p
          role="status"
          className="mt-8 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm leading-6 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          If an account exists for {email}, you&apos;ll receive a reset link
          shortly.
        </p>
      ) : (
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Email address</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
              className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? <LoaderCircle className="animate-spin" /> : "Send reset link"}
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-zinc-500">
        Remember your password?{" "}
        <Link
          href="/auth/sign-in"
          className="font-medium text-zinc-950 underline underline-offset-4 dark:text-white"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
