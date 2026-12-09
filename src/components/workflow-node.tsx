"use client";

import { NodeToolbar, Position } from "@xyflow/react";
import { Button } from "./ui/button";
import { SettingsIcon, TrashIcon } from "lucide-react";

interface WorkflowNodeProps {
  children: React.ReactNode;
  showToolbar?: boolean;
  onDelete?: () => void;
  onSettings?: () => void;
  name?: string;
  description?: string;
}

export function WorkflowNode({
  children,
  description,
  name,
  onDelete,
  onSettings,
  showToolbar = true,
}: WorkflowNodeProps) {
  return (
    <>
      {showToolbar && (
        <NodeToolbar>
          <Button size={"icon"} variant={"ghost"} onClick={onSettings}>
            <SettingsIcon className='size-4' />
          </Button>
          <Button size={"icon"} variant={"ghost"} onClick={onDelete}>
            <TrashIcon className='size-4' />
          </Button>
        </NodeToolbar>
      )}
      {children}
      {name && (
        <NodeToolbar
          position={Position.Bottom}
          isVisible
          className='max-w-50 text-center'
        >
          <p>{name}</p>
          {description && <p className='truncate'>{description}</p>}
        </NodeToolbar>
      )}
    </>
  );
}
