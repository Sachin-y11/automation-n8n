"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient, sendVerificationEmail } from "@/lib/auth-client";

type Action = "link" | "code" | "verify" | null;

export function VerifyEmailForm({
  initialEmail,
}: {
  initialEmail: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [action, setAction] = useState<Action>(null);
  const [codeSent, setCodeSent] = useState(false);

  async function sendLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setAction("link");

    try {
      const result = await sendVerificationEmail({
        email,
        callbackURL: "/auth/verified",
      });

      if (result.error) {
        setError(result.error.message || "Unable to send a verification link.");
        return;
      }

      setMessage("If this address needs verification, a link will be sent.");
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to send a verification link.",
      );
    } finally {
      setAction(null);
    }
  }

  async function sendCode() {
    setError("");
    setMessage("");
    setAction("code");

    try {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "email-verification",
      });

      if (result.error) {
        setError(result.error.message || "Unable to send a verification code.");
        return;
      }

      setCodeSent(true);
      setMessage("If this address needs verification, a code will be sent.");
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to send a verification code.",
      );
    } finally {
      setAction(null);
    }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setAction("verify");

    try {
      const result = await authClient.emailOtp.verifyEmail({ email, otp });

      if (result.error) {
        setError(result.error.message || "That verification code is invalid.");
        return;
      }

      router.push("/workflows");
      router.refresh();
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to verify your email.",
      );
    } finally {
      setAction(null);
    }
  }

  return (
    <div className="w-full max-w-[390px]">
      <p className="text-sm font-medium text-orange-600">Email verification</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Verify your email
      </h1>
      <p className="mt-3 text-sm leading-6 text-zinc-500">
        Use the link from your email, or request a six-digit code to verify your
        address.
      </p>

      <form className="mt-8" onSubmit={sendLink}>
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
        <Button
          type="submit"
          variant="outline"
          size="lg"
          className="mt-4 w-full"
          disabled={action !== null}
        >
          {action === "link" ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            "Resend verification link"
          )}
        </Button>
        <Button
          type="button"
          size="lg"
          className="mt-3 w-full"
          disabled={action !== null}
          onClick={sendCode}
        >
          {action === "code" ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            "Send a verification code"
          )}
        </Button>
      </form>

      {codeSent && (
        <form className="mt-6 space-y-4" onSubmit={verifyCode}>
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
          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={action !== null || otp.length !== 6}
          >
            {action === "verify" ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              "Verify email"
            )}
          </Button>
        </form>
      )}

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </p>
      )}
      {message && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          {message}
        </p>
      )}

      <p className="mt-6 text-center text-sm text-zinc-500">
        <Link
          href="/auth/sign-in"
          className="font-medium text-zinc-950 underline underline-offset-4 dark:text-white"
        >
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
