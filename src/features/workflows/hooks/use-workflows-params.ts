import { useQueryStates } from "nuqs";
import { workflowsParams } from "@/features/workflows/server/params";

export const useWorkflowsParams = () => {
  return useQueryStates(workflowsParams);
};
