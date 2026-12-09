import type { Node } from "@xyflow/react";
import type { NodeType } from "@/generated/prisma/enums";

export type WorkflowNode = Node<Record<string, unknown>, NodeType> & {
  type: NodeType;
};
