"use client";

import {
  EmptyView,
  EntityContainer,
  EntityHeader,
  EntityItem,
  EntityList,
  EntityPagination,
  EntitySearch,
} from "@/components/entity-components";

import {
  useCreateWorkflow,
  useRemoveWorkflow,
  useSuspenseWorkflow,
} from "@/features/workflows/hooks/use-workflows";
import { useWorkflowsParams } from "@/features/workflows/hooks/use-workflows-params";
import { type Workflows } from "@/generated/prisma/client";
import { useEntityDebounce } from "@/hooks/use-entity-debounce";
import { useUpgradeModal } from "@/hooks/use-upgrade-modal";
import { WorkflowIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";

export const WorkflowsSearch = () => {
  const [params, setParams] = useWorkflowsParams();

  const { searchValue, onSearchChange } = useEntityDebounce({
    params: params,
    setParams: setParams,
  });

  return (
    <EntitySearch
      value={searchValue}
      onChange={onSearchChange}
      placeHolder='Search workflows...'
    />
  );
};

export const WorkflowsList = () => {
  const workflows = useSuspenseWorkflow();
  const [params] = useWorkflowsParams();
  const emptyView =
    workflows.data.totalCount === 0 && !params.search ? (
      <WorkflowsEmpty />
    ) : params.search ? (
      <EmptyView
        title='No matching workflows'
        message={`No workflows match "${params.search}". Try a different search.`}
      />
    ) : (
      <EmptyView
        title='No workflows found'
        message='Try another page to find your workflows.'
      />
    );

  return (
    <EntityList
      items={workflows.data.items}
      getKey={(workflow) => workflow.id}
      renderItem={(item) => <WorkflowItem data={item} />}
      emptyView={emptyView}
    />
  );
};

const useCreateWorkflowAction = () => {
  const router = useRouter();
  const createWorkflow = useCreateWorkflow();
  const { modal, handleError } = useUpgradeModal();

  const handleCreateWorkflow = () => {
    createWorkflow.mutate(undefined, {
      onError: (error) => {
        handleError(error);
      },
      onSuccess: (data) => {
        router.push(`/workflows/${data.id}`);
      },
    });
  };

  return { createWorkflow, handleCreateWorkflow, modal };
};

export const WorkflowHeader = ({ disabled }: { disabled?: boolean }) => {
  const { createWorkflow, handleCreateWorkflow, modal } =
    useCreateWorkflowAction();

  return (
    <>
      {modal}
      <EntityHeader
        title='Workflows'
        description='Manage your workflows'
        newButtonLabel='New Workflow'
        disabled={disabled}
        onNew={handleCreateWorkflow}
        isCreating={createWorkflow.isPending}
      />
    </>
  );
};

export const WorkflowsPagination = () => {
  const workflows = useSuspenseWorkflow();

  const [params, setParams] = useWorkflowsParams();
  return (
    <EntityPagination
      disabled={workflows.isFetching}
      page={workflows.data.page}
      totalPages={workflows.data.totalPages}
      onPageChange={(page) => setParams({ ...params, page })}
    />
  );
};

export const WorkflowsContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <EntityContainer
      header={<WorkflowHeader />}
      search={<WorkflowsSearch />}
      pagination={<WorkflowsPagination />}
    >
      {children}
    </EntityContainer>
  );
};

export const WorkflowsEmpty = () => {
  const { createWorkflow, handleCreateWorkflow, modal } =
    useCreateWorkflowAction();

  return (
    <>
      {modal}
      <EmptyView
        title='No workflows yet'
        message='You have no workflows yet. Create your first workflow to get started.'
        onNew={handleCreateWorkflow}
        disabled={createWorkflow.isPending}
      />
    </>
  );
};

export const WorkflowItem = ({ data }: { data: Workflows }) => {
  const removeWorkflow = useRemoveWorkflow();

  return (
    <EntityItem
      href={`/workflows/${data.id}`}
      title={data.name}
      subTitle={`Updated ${formatDistanceToNow(data.updatedAt, {
        addSuffix: true,
      })}`}
      image={
        <div className='size-8 flex items-center justify-center'>
          <WorkflowIcon className='size-5 text-muted-foreground' />
        </div>
      }
      onRemove={() => removeWorkflow.mutate({ id: data.id })}
      isRemoving={removeWorkflow.isPending}
    />
  );
};
