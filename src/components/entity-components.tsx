"use client";

import Link from "next/link";
import {
  LoaderCircle,
  MoreVerticalIcon,
  PackageOpenIcon,
  Plus,
  SearchIcon,
  TrashIcon,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { Input } from "@/components/ui/input";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import React from "react";
import { Card, CardContent, CardDescription, CardTitle } from "./ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type ActionProps =
  | {
      onNew: () => void;
      newButtonHref?: never;
    }
  | {
      newButtonHref: string;
      onNew?: never;
    }
  | {
      onNew?: never;
      newButtonHref?: never;
    };

type Props = {
  title: string;
  description?: string;
  newButtonLabel?: string;
  disabled?: boolean;
  isCreating?: boolean;
} & ActionProps;

export function EntityHeader({
  title,
  description,
  newButtonLabel = "New",
  disabled = false,
  isCreating = false,
  onNew,
  newButtonHref,
}: Props) {
  const actionDisabled = disabled || isCreating;
  const actionContent = (
    <>
      {isCreating ? (
        <LoaderCircle
          aria-hidden='true'
          data-icon='inline-start'
          className='animate-spin'
        />
      ) : (
        <Plus aria-hidden='true' data-icon='inline-start' />
      )}
      {isCreating ? "Creating..." : newButtonLabel}
    </>
  );

  const newAction = onNew ? (
    <Button
      type='button'
      onClick={onNew}
      disabled={actionDisabled}
      aria-busy={isCreating}
    >
      {actionContent}
    </Button>
  ) : newButtonHref ? (
    actionDisabled ? (
      <span
        role='link'
        aria-disabled='true'
        className={cn(buttonVariants(), "pointer-events-none opacity-50")}
      >
        {actionContent}
      </span>
    ) : (
      <Link prefetch href={newButtonHref} className={buttonVariants()}>
        {actionContent}
      </Link>
    )
  ) : null;

  return (
    <header className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div className='min-w-0'>
        <h1 className='text-2xl font-semibold tracking-tight'>{title}</h1>
        {description ? (
          <p className='mt-1 text-sm text-muted-foreground'>{description}</p>
        ) : null}
      </div>
      {newAction}
    </header>
  );
}

export const EntityContainer = ({
  header,
  search,
  pagination,
  children,
}: {
  header: React.ReactNode;
  search: React.ReactNode;
  pagination: React.ReactNode;
  children: React.ReactNode;
}) => {
  return (
    <div className='p-4 md:px-10 md:py-6 h-full'>
      <div className='mx-auto max-w-7xl w-full flex flex-col gap-y-8 h-full'>
        {header}
        <div className='flex flex-col gap-y-4'>
          {search}
          {children}
        </div>
        {pagination}
      </div>
    </div>
  );
};

interface EntitySearchProps {
  value: string;
  onChange: (value: string) => void;
  placeHolder?: string;
}

export const EntitySearch = ({
  onChange,
  value,
  placeHolder,
}: EntitySearchProps) => {
  return (
    <div className='relative ml-auto'>
      <SearchIcon className='size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground' />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeHolder}
        className='max-w-50 bg-background shadow-none border-border pl-8'
      />
    </div>
  );
};

interface EntityPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export const EntityPagination = ({
  onPageChange,
  page,
  totalPages,
  disabled,
}: EntityPaginationProps) => {
  return (
    <div className='flex items-center justify-between gap-x-2 w-full'>
      <div className='flex-1 text-muted-foreground text-sm'>
        {`Page ${page} of ${totalPages || 1}`}
      </div>

      <div className='flex items-center justify-end space-x-2 py-4'>
        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1 || disabled}
        >
          Previous
        </Button>
        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(Math.min(totalPages || 1, page + 1))}
          disabled={page >= totalPages || disabled}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

interface EntityEmptyStateProps {
  title?: string;
  onNew?: () => void;
  message?: string;
  disabled?: boolean;
}

export const EmptyView = ({
  title = "No Workflows",
  onNew,
  message,
  disabled,
}: EntityEmptyStateProps) => {
  return (
    <Empty className='border border-dashed'>
      <EmptyHeader>
        <EmptyMedia variant={"icon"}>
          <PackageOpenIcon />
        </EmptyMedia>
      </EmptyHeader>
      <EmptyTitle>{title}</EmptyTitle>
      {message && <EmptyDescription>{message}</EmptyDescription>}

      {onNew && (
        <Button
          onClick={onNew}
          variant='outline'
          className='mt-4'
          disabled={disabled}
        >
          {disabled ? "Creating..." : "Create Workflow"}
        </Button>
      )}
    </Empty>
  );
};

interface EntityListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey?: (item: T, index: number) => string | number;
  emptyView?: React.ReactNode;
  className?: string;
}

export const EntityList = <T,>({
  items,
  renderItem,
  getKey,
  emptyView,
  className,
}: EntityListProps<T>) => {
  if (items.length === 0 && emptyView) {
    return (
      <div className='flex-1 flex justify-center items-center'>
        <div className='max-w-sm mx-auto'>{emptyView}</div>
      </div>
    );
  }

  return (
    <div className={cn(className, "flex flex-col gap-y-4")}>
      {items.map((item, index) => (
        <div key={getKey?.(item, index) ?? index}>
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
};

type EntityItemBaseProps = {
  href: string;
  title: string;
  subTitle?: string;
  image?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

type EntityItemProps = EntityItemBaseProps &
  (
    | {
        onRemove: () => void | Promise<void>;
        isRemoving?: boolean;
      }
    | {
        onRemove?: never;
        isRemoving?: never;
      }
  );

export const EntityItem = ({
  title,
  href,
  actions,
  className,
  image,
  isRemoving,
  onRemove,
  subTitle,
}: EntityItemProps) => {
  const handleRemove = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isRemoving) return;

    await onRemove?.();
  };

  return (
    <Card
      aria-busy={isRemoving || undefined}
      className={cn(
        "p-4 shadow-none hover:shadow",
        isRemoving && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <CardContent className='flex flex-row items-center justify-between p-0'>
        <Link
          href={href}
          prefetch
          aria-disabled={isRemoving || undefined}
          tabIndex={isRemoving ? -1 : undefined}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isRemoving && "pointer-events-none",
          )}
        >
          {image}
          <div className='min-w-0'>
            <CardTitle className='truncate text-base font-medium'>
              {title}
            </CardTitle>
            {subTitle && (
              <CardDescription className='truncate text-xs'>
                {subTitle}
              </CardDescription>
            )}
          </div>
        </Link>

        {(actions || onRemove) && (
          <div className='ml-3 flex shrink-0 items-center gap-2'>
            {actions}
            {onRemove && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      size='icon'
                      variant='ghost'
                      aria-label={`More actions for ${title}`}
                      disabled={isRemoving}
                    >
                      <MoreVerticalIcon />
                    </Button>
                  }
                />
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem
                    onClick={handleRemove}
                    variant='destructive'
                    disabled={isRemoving}
                  >
                    <TrashIcon />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
