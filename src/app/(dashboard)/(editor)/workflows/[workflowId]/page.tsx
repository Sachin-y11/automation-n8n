import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { ProtectedRoute } from "@/app/(dashboard)/protected-route";
import { prefetchWorkflow } from "@/features/workflows/server/prefetch";
import { Skeleton } from "@/components/ui/skeleton";
import { HydrateClient } from "@/trpc/server";
import { Editor } from "@/features/editor/components/editor";
import { EditorHeader } from "@/features/editor/components/editor-header";

type Props = {
  params: Promise<{
    workflowId: string;
  }>;
};

export default function WorkflowIdPage({ params }: Props) {
  return (
    <ProtectedRoute>
      <PrefetchedWorkflow params={params} />
    </ProtectedRoute>
  );
}

async function PrefetchedWorkflow({ params }: Props) {
  const { workflowId } = await params;
  await prefetchWorkflow(workflowId);

  return (
    <HydrateClient>
      <ErrorBoundary
        fallback={
          <p role='alert' className='p-6 text-sm text-destructive'>
            We couldn&apos;t load this workflow. Refresh the page to try again.
          </p>
        }
      >
        <Suspense
          fallback={
            <div
              role='status'
              aria-label='Loading workflow'
              className='flex flex-col gap-3 p-6'
            >
              <Skeleton className='h-8 w-48' />
              <Skeleton className='h-24 w-full' />
            </div>
          }
        >
          <EditorHeader workflowId={workflowId} />
          <main className='flex-1'>
            <Editor workflowId={workflowId} />
          </main>
        </Suspense>
      </ErrorBoundary>
    </HydrateClient>
  );
}
