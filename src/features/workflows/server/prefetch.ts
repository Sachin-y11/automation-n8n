import { prefetch, trpc } from "@/trpc/server";
import { createLoader, SearchParams } from "nuqs/server";
import { workflowsParams } from "./params";

const loadWorkflowsParams = createLoader(workflowsParams);

/**
 * Prefetch all workflows for the current user.
 */
export const prefetchWorkflows = async (searchParams: Promise<SearchParams>) => {
  const params = await loadWorkflowsParams(searchParams);
  await prefetch(trpc.workflow.getMany.queryOptions(params));
};

export const prefetchWorkflow = async (id: string) => {
  await prefetch(trpc.workflow.getOne.queryOptions({ id }));
};
