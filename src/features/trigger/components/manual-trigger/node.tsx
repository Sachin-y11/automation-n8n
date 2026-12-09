"use client";

import { memo, useState } from "react";
import { NodeProps } from "@xyflow/react";
import { BaseTrigger } from "@/features/trigger/components/base-trigger-node";
import { MousePointerIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export const ManualTriggerNode = memo((props: NodeProps) => {
  const [open, setOpen] = useState(false);

  const nodeStatus = "success";

  return (
    <>
      <BaseTrigger
        {...props}
        status={nodeStatus}
        icon={MousePointerIcon}
        name="When clicking 'Execution Workflow'"
        onSettings={() => setOpen(true)}
        onDoubleClick={() => setOpen(true)}
      />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side='right' className='w-full max-w-md overflow-y-auto'>
          <SheetHeader>
            <SheetTitle>Manual Trigger</SheetTitle>
            <SheetDescription>Start this workflow manually.</SheetDescription>
          </SheetHeader>

          <div className='space-y-4 px-4 pb-4'>
            <p className='text-sm text-muted-foreground'>
              This workflow will begin when you select the execution action.
            </p>
            <Button
              type='button'
              className='w-full'
              onClick={() => setOpen(false)}
            >
              Done
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
});

ManualTriggerNode.displayName = "ManualTriggerNode";
