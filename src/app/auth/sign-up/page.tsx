"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");

    try {
      const result = await signUp.email({
        name,
        email,
        password,
        callbackURL: "/auth/verified",
      });

      if (result.error) {
        setError(result.error.message || "Unable to create account.");
        return;
      }

      router.push(`/auth/verify-email?email=${encodeURIComponent(email)}`);
      router.refresh();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Unable to create account.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='w-full max-w-97.5'>
      <Link
        href='/'
        className='mb-12 inline-flex items-center text-sm text-zinc-500 lg:hidden'
      >
        Automation
      </Link>
      <div>
        <p className='text-sm font-medium text-orange-600'>Get started</p>
        <h1 className='mt-2 text-3xl font-semibold tracking-tight'>
          Create your account
        </h1>
        <p className='mt-3 text-sm leading-6 text-zinc-500'>
          Start building reliable workflows in minutes.
        </p>
      </div>

      <form className='mt-8 space-y-5' onSubmit={handleSubmit}>
        <label className='block'>
          <span className='mb-2 block text-sm font-medium'>Full name</span>
          <input
            name='name'
            type='text'
            required
            autoComplete='name'
            placeholder='Alex Morgan'
            className='h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950'
          />
        </label>
        <label className='block'>
          <span className='mb-2 block text-sm font-medium'>Email address</span>
          <input
            name='email'
            type='email'
            required
            autoComplete='email'
            placeholder='you@company.com'
            className='h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950'
          />
        </label>
        <label className='block'>
          <span className='mb-2 block text-sm font-medium'>Password</span>
          <input
            name='password'
            type='password'
            required
            minLength={8}
            autoComplete='new-password'
            placeholder='At least 8 characters'
            className='h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-400 focus:ring-3 focus:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950'
          />
        </label>

        {error && (
          <p
            role='alert'
            className='rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300'
          >
            {error}
          </p>
        )}

        <Button type='submit' size='lg' className='w-full' disabled={loading}>
          {loading ? (
            <LoaderCircle className='animate-spin' />
          ) : (
            <>
              Create account
              <ArrowRight />
            </>
          )}
        </Button>
      </form>

      <p className='mt-6 text-center text-sm text-zinc-500'>
        Already have an account?{" "}
        <Link
          href='/auth/sign-in'
          className='font-medium text-zinc-950 underline underline-offset-4 dark:text-white'
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
