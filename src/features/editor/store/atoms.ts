import type { ReactFlowInstance } from "@xyflow/react";
import type { WorkflowNode } from "@/features/workflows/types";
import { atom } from "jotai";

export const editorAtom = atom<ReactFlowInstance<WorkflowNode> | null>(null);
