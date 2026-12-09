import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { ProtectedRoute } from "@/app/(dashboard)/protected-route";
import {
  WorkflowsContainer,
  WorkflowsList,
} from "@/features/workflows/components/workflows";
import { prefetchWorkflows } from "@/features/workflows/server/prefetch";
import { Skeleton } from "@/components/ui/skeleton";
import { HydrateClient } from "@/trpc/server";
import { SearchParams } from "nuqs/server";

type Props = {
  searchParams: Promise<SearchParams>;
};

export default function WorkflowsPage({ searchParams }: Props) {
  return (
    <ProtectedRoute>
      <PrefetchedWorkflows searchParams={searchParams} />
    </ProtectedRoute>
  );
}

async function PrefetchedWorkflows({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  await prefetchWorkflows(searchParams);

  return (
    <WorkflowsContainer>
      <HydrateClient>
        <ErrorBoundary
          fallback={
            <p role='alert' className='p-6 text-sm text-destructive'>
              We couldn&apos;t load your workflows. Refresh the page to try
              again.
            </p>
          }
        >
          <Suspense
            fallback={
              <div
                role='status'
                aria-label='Loading workflows'
                className='flex flex-col gap-3 p-6'
              >
                <Skeleton className='h-8 w-48' />
                <Skeleton className='h-24 w-full' />
              </div>
            }
          >
            <WorkflowsList />
          </Suspense>
        </ErrorBoundary>
      </HydrateClient>
    </WorkflowsContainer>
  );
}
