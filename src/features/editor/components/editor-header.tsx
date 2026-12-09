"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { editorAtom } from "@/features/editor/store/atoms";
import {
  useSuspenseWorkflowById,
  useUpdateWorkflow,
  useUpdateWorkflowName,
} from "@/features/workflows/hooks/use-workflows";
import { useAtomValue } from "jotai";
import { SaveIcon } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useRef, useState } from "react";

const EditorSaveButton = ({ workflowId }: { workflowId: string }) => {
  const editor = useAtomValue(editorAtom);
  const saveWorkflow = useUpdateWorkflow();

  const handleSave = () => {
    if (!editor) {
      return;
    }

    const nodes = editor.getNodes();
    const edges = editor.getEdges();

    saveWorkflow.mutate({
      id: workflowId,
      edges,
      nodes,
    });
  };

  return (
    <div className='ml-auto'>
      <Button
        size='sm'
        disabled={!editor || saveWorkflow.isPending}
        onClick={handleSave}
      >
        <SaveIcon />
        Save
      </Button>
    </div>
  );
};

const EditorBreadcrumbs = ({ workflowId }: { workflowId: string }) => {
  const workflow = useSuspenseWorkflowById(workflowId);
  const updateWorkflowName = useUpdateWorkflowName();
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState("");
  const isSaving = useRef(false);

  const saveName = () => {
    if (isSaving.current || updateWorkflowName.isPending) return;

    const name = draftName.trim();
    if (!name || name === workflow.data.name) {
      setIsEditing(false);
      return;
    }

    isSaving.current = true;
    updateWorkflowName.mutate(
      { id: workflowId, name },
      {
        onSuccess: () => setIsEditing(false),
        onSettled: () => {
          isSaving.current = false;
        },
      },
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveName();
  };

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href='/workflows' />}>
            Workflows
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          {isEditing ? (
            <form onSubmit={handleSubmit}>
              <Input
                aria-label='Workflow name'
                autoFocus
                className='h-8 w-56'
                disabled={updateWorkflowName.isPending}
                onBlur={saveName}
                onChange={(event) => setDraftName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    event.preventDefault();
                    setDraftName(workflow.data.name);
                    setIsEditing(false);
                  }
                }}
                value={draftName}
              />
            </form>
          ) : (
            <Button
              aria-current='page'
              aria-label={`Rename workflow ${workflow.data.name}`}
              className='h-auto p-0 font-normal text-foreground'
              onClick={() => {
                setDraftName(workflow.data.name);
                setIsEditing(true);
              }}
              size='sm'
              variant='link'
            >
              {workflow.data.name}
            </Button>
          )}
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export const EditorHeader = ({ workflowId }: { workflowId: string }) => {
  return (
    <header className='flex h-14 w-full shrink-0 items-center gap-2 border-b bg-background'>
      <SidebarTrigger />
      <div className='flex min-w-0 flex-1 items-center px-4'>
        <EditorBreadcrumbs workflowId={workflowId} />
        <EditorSaveButton workflowId={workflowId} />
      </div>
    </header>
  );
};
