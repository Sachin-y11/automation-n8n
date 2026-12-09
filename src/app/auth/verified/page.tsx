import Link from "next/link";

export default function VerifiedPage() {
  return (
    <div className="w-full max-w-[390px]">
      <p className="text-sm font-medium text-orange-600">Email verified</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        You&apos;re all set.
      </h1>
      <p className="mt-3 text-sm leading-6 text-zinc-500">
        Your email address has been confirmed. Continue to your workflows.
      </p>
      <Link
        href="/workflows"
        className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        Continue
      </Link>
    </div>
  );
}
