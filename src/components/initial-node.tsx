"use client";

import { memo, useState } from "react";
import { PlaceholderNode } from "./react-flow/placeholder-node";
import { PlusIcon } from "lucide-react";
import { NodeProps } from "@xyflow/react";
import { WorkflowNode } from "./workflow-node";
import { NodeSelector } from "./node-selector";

export const InitialNode = memo((props: NodeProps) => {
  const [selectorOpen, setSelectorOpen] = useState(false);

  return (
    <NodeSelector open={selectorOpen} onOpenChange={setSelectorOpen}>
      <WorkflowNode
        showToolbar={false}
        name='Initial Node'
        description='Click to add a node'
      >
        <PlaceholderNode {...props} onClick={() => setSelectorOpen(true)}>
          <div className='flex cursor-pointer items-center justify-center'>
            <PlusIcon className='size-4' />
          </div>
        </PlaceholderNode>
      </WorkflowNode>
    </NodeSelector>
  );
});

InitialNode.displayName = "InitialNode";
