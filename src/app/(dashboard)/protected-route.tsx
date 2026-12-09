import { Suspense, type ReactNode } from "react";
import Loading from "@/app/loading";
import { requireVerifiedSession } from "@/lib/auth-guard";

export function ProtectedRoute({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Suspense fallback={<Loading />}>
      <VerifiedSession>{children}</VerifiedSession>
    </Suspense>
  );
}

async function VerifiedSession({
  children,
}: Readonly<{ children: ReactNode }>) {
  await requireVerifiedSession();
  return children;
}
