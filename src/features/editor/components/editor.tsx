"use client";

import { useState, useCallback } from "react";
import {
  ReactFlow,
  addEdge,
  type Edge,
  type OnConnect,
  type OnNodesChange,
  type OnEdgesChange,
  type OnNodeDrag,
  Background,
  Controls,
  Panel,
} from "@xyflow/react";

import "@xyflow/react/style.css";

import { useSuspenseWorkflowById } from "@/features/workflows/hooks/use-workflows";
import { nodeComponents } from "@/config/node-components";
import { AddNodeButton } from "./add-node-button";
import { useSetAtom } from "jotai";
import { editorAtom } from "@/features/editor/store/atoms";
import type { WorkflowNode } from "@/features/workflows/types";

const onNodeDrag: OnNodeDrag = (_, node) => {
  console.log("drag event", node.data);
};

export const Editor = ({ workflowId }: { workflowId: string }) => {
  const workflow = useSuspenseWorkflowById(workflowId);
  const setEditor = useSetAtom(editorAtom);

  const [nodes, setNodes] = useState<WorkflowNode[]>(workflow.data.nodes);
  const [edges, setEdges] = useState<Edge[]>(workflow.data.edges);

  const onNodesChange: OnNodesChange<WorkflowNode> = useCallback(
    (changes) => setNodes((nds) => changes.applyTo(nds)),
    [setNodes],
  );
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => changes.applyTo(eds)),
    [setEdges],
  );
  const onConnect: OnConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges],
  );

  return (
    <div className='size-full flex-1'>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDrag={onNodeDrag}
        nodeTypes={nodeComponents}
        fitView
        onInit={setEditor}
        snapGrid={[10, 10]}
        snapToGrid
        panOnScroll
        panOnDrag={false}
        selectionOnDrag
      >
        <Background />
        <Controls />
        <Panel position='top-right'>
          <AddNodeButton />
        </Panel>
      </ReactFlow>
    </div>
  );
};
