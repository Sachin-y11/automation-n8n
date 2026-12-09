"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

type ErrorScreenProps = {
  error: unknown;
  retry: () => void;
};

export function ErrorScreen({ error, retry }: ErrorScreenProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="mb-8 flex items-center gap-3">
        <Image
          src="/logo.svg"
          alt="Automation"
          width={50}
          height={33}
          priority
          style={{ height: "auto" }}
        />
        <span className="text-base font-semibold tracking-tight">Automation</span>
      </div>

      <section className="w-full max-w-md rounded-2xl border border-border bg-card px-8 py-10 text-center shadow-sm">
        <div
          aria-hidden="true"
          className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-2xl font-semibold text-destructive"
        >
          !
        </div>
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          Something went wrong
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          We hit an unexpected error.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The page couldn&apos;t load properly. Try again, or return to the
          homepage.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button onClick={retry}>Try again</Button>
          <Link
            href="/"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
