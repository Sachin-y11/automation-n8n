import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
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
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Error 404
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          This page could not be found.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The page may have moved, or the address might be incorrect.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
