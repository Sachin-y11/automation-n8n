"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient, signIn } from "@/lib/auth-client";

export default function EmailCodeSignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (!codeSent) {
        const result = await authClient.emailOtp.sendVerificationOtp({
          email,
          type: "sign-in",
        });

        if (result.error) {
          setError(result.error.message || "Unable to send a sign-in code.");
          return;
        }

        setCodeSent(true);
        setMessage("If an account exists for this address, a code will be sent.");
        return;
      }

      const result = await signIn.emailOtp({
        email,
        otp,
        callbackURL: "/workflows",
      });

      if (result.error) {
        setError(result.error.message || "Unable to sign in with that code.");
        return;
      }

      router.push("/workflows");
      router.refresh();
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to complete email sign-in.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function resendCode() {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "sign-in",
      });

      if (result.error) {
        setError(result.error.message || "Unable to resend the sign-in code.");
        return;
      }

      setMessage("If an account exists for this address, a code will be sent.");
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to resend the sign-in code.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[390px]">
      <p className="text-sm font-medium text-orange-600">Passwordless sign-in</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Sign in with email
      </h1>
      <p className="mt-3 text-sm leading-6 text-zinc-500">
        We&apos;ll email you a one-time code. It expires in five minutes.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Email address</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            readOnly={codeSent}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
            className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 read-only:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:read-only:bg-zinc-900"
          />
        </label>

        {codeSent && (
          <label className="block">
            <span className="mb-2 block text-sm font-medium">
              Six-digit code
            </span>
            <input
              name="otp"
              type="text"
              required
              minLength={6}
              maxLength={6}
              pattern="[0-9]{6}"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-center text-lg tracking-[0.35em] outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950"
            />
          </label>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            {error}
          </p>
        )}
        {message && (
          <p
            role="status"
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {message}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={loading || (codeSent && otp.length !== 6)}
        >
          {loading ? (
            <LoaderCircle className="animate-spin" />
          ) : codeSent ? (
            <>
              Verify and sign in
              <ArrowRight />
            </>
          ) : (
            "Send sign-in code"
          )}
        </Button>
      </form>

      {codeSent && (
        <div className="mt-4 flex justify-center gap-4 text-sm text-zinc-500">
          <button
            type="button"
            onClick={resendCode}
            disabled={loading}
            className="underline underline-offset-4 disabled:opacity-50"
          >
            Resend code
          </button>
          <button
            type="button"
            onClick={() => {
              setCodeSent(false);
              setOtp("");
              setMessage("");
              setError("");
            }}
            disabled={loading}
            className="underline underline-offset-4 disabled:opacity-50"
          >
            Change email
          </button>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-zinc-500">
        <Link
          href="/auth/sign-in"
          className="font-medium text-zinc-950 underline underline-offset-4 dark:text-white"
        >
          Back to password sign in
        </Link>
      </p>
    </div>
  );
}
