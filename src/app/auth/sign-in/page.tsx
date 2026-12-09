"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");

    try {
      const result = await signIn.email({
        email,
        password,
        callbackURL: "/workflows",
      });

      if (result.error) {
        setError(result.error.message || "Unable to sign in.");
        setUnverifiedEmail(
          result.error.code === "EMAIL_NOT_VERIFIED" ? email : "",
        );
        return;
      }

      window.location.assign("/workflows");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[390px]">
      <Link href="/" className="mb-12 inline-flex items-center text-sm text-zinc-500 lg:hidden">
        Automation
      </Link>
      <div>
        <p className="text-sm font-medium text-orange-600">Welcome back</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Sign in to your account
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-500">
          Continue building and managing your automations.
        </p>
      </div>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Email address</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950"
          />
        </label>
        <label className="block">
          <span className="mb-2 flex items-center justify-between text-sm font-medium">
            Password
            <Link
              href="/auth/forgot-password"
              className="text-xs text-zinc-500 underline underline-offset-4 hover:text-zinc-950 dark:hover:text-white"
            >
              Forgot password?
            </Link>
          </span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950"
          />
        </label>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {error}
            {unverifiedEmail && (
              <>
                {" "}
                <Link
                  href={`/auth/verify-email?email=${encodeURIComponent(unverifiedEmail)}`}
                  className="font-medium underline underline-offset-4"
                >
                  Verify your email
                </Link>
              </>
            )}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <>
              Sign in
              <ArrowRight />
            </>
          )}
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-zinc-500">
        Prefer a code?{" "}
        <Link
          href="/auth/sign-in/email-code"
          className="font-medium text-zinc-950 underline underline-offset-4 dark:text-white"
        >
          Sign in with email
        </Link>
      </p>

      <p className="mt-6 text-center text-sm text-zinc-500">
        New to Automation?{" "}
        <Link href="/auth/sign-up" className="font-medium text-zinc-950 underline underline-offset-4 dark:text-white">
          Create an account
        </Link>
      </p>
    </div>
  );
}
