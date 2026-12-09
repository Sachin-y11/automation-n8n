"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { resetPassword } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function ResetPasswordForm({
  token,
  invalidToken,
}: {
  token: string;
  invalidToken: boolean;
}) {
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const newPassword = String(form.get("password") || "");
    const confirmation = String(form.get("confirmation") || "");

    if (newPassword !== confirmation) {
      setError("The passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      const result = await resetPassword({ newPassword, token });

      if (result.error) {
        setError(result.error.message || "Unable to reset your password.");
        return;
      }

      setComplete(true);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to reset your password.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[390px]">
      <p className="text-sm font-medium text-orange-600">Account recovery</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Set a new password
      </h1>

      {complete ? (
        <>
          <p role="status" className="mt-3 text-sm leading-6 text-zinc-500">
            Your password has been updated. You can now sign in with it.
          </p>
          <Link
            href="/auth/sign-in"
            className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Go to sign in
          </Link>
        </>
      ) : invalidToken || !token ? (
        <>
          <p role="alert" className="mt-3 text-sm leading-6 text-zinc-500">
            This reset link is invalid or has expired. Request a new one to
            continue.
          </p>
          <Link
            href="/auth/forgot-password"
            className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Request a new reset link
          </Link>
        </>
      ) : (
        <>
          <p className="mt-3 text-sm leading-6 text-zinc-500">
            Choose a strong password with at least 8 characters.
          </p>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">
                New password
              </span>
              <input
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">
                Confirm password
              </span>
              <input
                name="confirmation"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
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

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                "Update password"
              )}
            </Button>
          </form>
        </>
      )}
    </div>
  );
}
