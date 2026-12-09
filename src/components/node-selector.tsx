"use client";
/* eslint-disable @next/next/no-img-element */

import { NodeType } from "@/generated/prisma/enums";
import { createId } from "@paralleldrive/cuid2";
import { GlobeIcon, MousePointerClickIcon } from "lucide-react";
import React, { useCallback } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { useReactFlow } from "@xyflow/react";
import { toast } from "sonner";

export type NodeTypeOptions = {
  type: NodeType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className: string }> | string;
};

const triggerNodes: NodeTypeOptions[] = [
  {
    type: NodeType.MANUAL_TRIGGER,
    label: "Trigger Manually",
    description:
      "Runs the flow when you click a button. Good for getting started quickly.",
    icon: MousePointerClickIcon,
  },
];

const executionNodes: NodeTypeOptions[] = [
  {
    type: NodeType.HTTP_REQUEST,
    label: "HTTP Request",
    description: "Makes an HTTP request.",
    icon: GlobeIcon,
  },
];

interface NodeSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactElement;
}

export function NodeSelector({
  children,
  onOpenChange,
  open,
}: NodeSelectorProps) {
  const { setNodes, getNodes, screenToFlowPosition } = useReactFlow();

  const handleNodeSelect = useCallback((nodeType: NodeTypeOptions) => {
    if (nodeType.type === NodeType.MANUAL_TRIGGER) {
      const hasManualTrigger = getNodes().some(
        (node) => node.type === NodeType.MANUAL_TRIGGER,
      );

      if (hasManualTrigger) {
        toast.error("Only one manual trigger is allowed per workflow");
        return;
      }
    }

    setNodes((nodes) => {
      const initialNode = nodes.find((node) => node.type === NodeType.INITIAL);

      if (initialNode) {
        return [
          {
            id: initialNode.id,
            data: {},
            position: initialNode.position,
            type: nodeType.type,
          },
        ];
      }

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      return [
        ...nodes,
        {
          id: createId(),
          data: {},
          position: screenToFlowPosition({
            x: centerX + (Math.random() - 0.5) * 200,
            y: centerY + (Math.random() - 0.5) * 200,
          }),
          type: nodeType.type,
        },
      ];
    });

    onOpenChange(false);
  }, [getNodes, onOpenChange, screenToFlowPosition, setNodes]);

  return (
    <Sheet onOpenChange={onOpenChange} open={open}>
      <SheetTrigger render={children} />
      <SheetContent side='right' className={"w-full max-w-md overflow-y-auto"}>
        <SheetHeader>
          <SheetTitle>What triggers this workflow?</SheetTitle>
          <SheetDescription>
            A trigger is step that starts your workflow.
          </SheetDescription>
        </SheetHeader>
        <div>
          {triggerNodes.map((nodeType) => {
            const Icon = nodeType.icon;

            return (
              <div
                key={nodeType.type}
                className='w-full justify-start h-auto px-4 py-5 rounded-none cursor-pointer border-l-2 border-transparent hover:border-l-primary'
                onClick={() => handleNodeSelect(nodeType)}
              >
                <div className='flex items-center gap-6 w-full overflow-hidden'>
                  {typeof Icon === "string" ? (
                    <img
                      src={Icon}
                      alt={nodeType.label}
                      className='size-5 object-contain rounded-sm'
                    />
                  ) : (
                    <Icon className='size-5' />
                  )}
                  <div className='flex flex-col items-start text-left'>
                    <span className='font-medium text-sm'>
                      {nodeType.label}
                    </span>
                    <span className='text-xs text-muted-foreground'>
                      {nodeType.description}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <hr />
        <div>
          {executionNodes.map((nodeType) => {
            const Icon = nodeType.icon;

            return (
              <div
                key={nodeType.type}
                className='w-full justify-start h-auto px-4 py-5 rounded-none cursor-pointer border-l-2 border-transparent hover:border-l-primary'
                onClick={() => handleNodeSelect(nodeType)}
              >
                <div className='flex items-center gap-6 w-full overflow-hidden'>
                  {typeof Icon === "string" ? (
                    <img
                      src={Icon}
                      alt={nodeType.label}
                      className='size-5 object-contain rounded-sm'
                    />
                  ) : (
                    <Icon className='size-5' />
                  )}
                  <div className='flex flex-col items-start text-left'>
                    <span className='font-medium text-sm'>
                      {nodeType.label}
                    </span>
                    <span className='text-xs text-muted-foreground'>
                      {nodeType.description}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
