import { useTRPC } from "@/trpc/client";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useWorkflowsParams } from "./use-workflows-params";

/**
 * Hook to fetch all workflows using suspense
 */
export const useSuspenseWorkflow = () => {
  const trpc = useTRPC();

  const [params] = useWorkflowsParams();

  return useSuspenseQuery(trpc.workflow.getMany.queryOptions(params));
};

export const useSuspenseWorkflowById = (id: string) => {
  const trpc = useTRPC();

  return useSuspenseQuery(trpc.workflow.getOne.queryOptions({ id }));
};

export const useUpdateWorkflowName = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.workflow.updateName.mutationOptions({
      onSuccess: async (data) => {
        await queryClient.invalidateQueries(
          trpc.workflow.getMany.queryOptions({}),
        );
        await queryClient.invalidateQueries(
          trpc.workflow.getOne.queryFilter({ id: data.id }),
        );
        toast.success("Workflow name updated");
      },
      onError: (error) => {
        toast.error("Failed to update workflow name", {
          description: error.message,
        });
      },
    }),
  );
};

export const useUpdateWorkflow = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.workflow.update.mutationOptions({
      onSuccess: async (data) => {
        await Promise.all([
          queryClient.invalidateQueries(
            trpc.workflow.getMany.queryOptions({}),
          ),
          queryClient.invalidateQueries(
            trpc.workflow.getOne.queryFilter({ id: data.id }),
          ),
        ]);
        toast.success("Workflow saved");
      },
      onError: (error) => {
        toast.error("Failed to save workflow", {
          description: error.message,
        });
      },
    }),
  );
};

/**
 * hook to create a workflow using mutation
 */
export const useCreateWorkflow = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.workflow.create.mutationOptions({
      onSuccess: async (data) => {
        await queryClient.invalidateQueries(
          trpc.workflow.getMany.queryOptions({}),
        );
        toast.success("Workflow created successfully", {
          description: `Workflow created: ${data.name}`,
        });
      },
      onError: (error) => {
        toast.error("Failed to create workflow", {
          description: error.message,
        });
      },
    }),
  );
};

/**
 * Hook to remove the workflow using mutation
 */

export const useRemoveWorkflow = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.workflow.remove.mutationOptions({
      onSuccess: async (data) => {
        await queryClient.invalidateQueries(
          trpc.workflow.getMany.queryOptions({}),
        );
        await queryClient.invalidateQueries(
          trpc.workflow.getOne.queryFilter({ id: data.id }),
        );
        toast.success("Workflow deleted successfully");
      },
      onError: (error) => {
        toast.error("Failed to delete workflow", {
          description: error.message,
        });
      },
    }),
  );
};
