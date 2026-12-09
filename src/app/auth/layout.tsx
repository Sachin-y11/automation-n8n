import Link from "next/link";
import { Workflow } from "lucide-react";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="grid min-h-full lg:grid-cols-[1fr_0.95fr]">
      <section className="relative hidden overflow-hidden border-r border-zinc-200 bg-zinc-50 p-10 dark:border-zinc-800 dark:bg-zinc-950 lg:flex lg:flex-col">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid size-9 place-items-center rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
            <Workflow className="size-5" />
          </span>
          Automation
        </Link>
        <div className="my-auto max-w-xl">
          <div className="mb-8 h-px w-16 bg-orange-500" />
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-orange-600">
            Workflow platform
          </p>
          <h1 className="mt-5 text-5xl leading-[1.05] font-semibold tracking-tight">
            Build smarter,
            <br />
            run automatically.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Connect your tools and turn repetitive work into reliable
            automated workflows.
          </p>
        </div>
        <p className="text-sm text-zinc-500">
          Trusted by teams building better processes.
        </p>
      </section>

      <section className="flex min-h-full items-center justify-center px-6 py-12">
        {children}
      </section>
    </main>
  );
}
