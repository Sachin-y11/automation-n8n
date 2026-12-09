"use client";

import { NodeProps, useReactFlow } from "@xyflow/react";
import { memo, useEffect, useId, useState } from "react";
import { BaseExecution } from "@/features/executions/components/base-execution";
import { GlobeIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, useForm } from "react-hook-form";

export type HttpRequestNodeData = {
  endpoint?: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: string;
  [key: string]: unknown;
};

type HttpRequestFormValues = {
  endpoint: string;
  method: NonNullable<HttpRequestNodeData["method"]>;
  body: string;
};

const httpMethods = [
  { label: "GET", value: "GET" },
  { label: "POST", value: "POST" },
  { label: "PUT", value: "PUT" },
  { label: "PATCH", value: "PATCH" },
  { label: "DELETE", value: "DELETE" },
] as const;

export const HttpRequestNode = memo((props: NodeProps) => {
  const { updateNodeData } = useReactFlow();
  const [open, setOpen] = useState(false);
  const nodeData = props.data as HttpRequestNodeData;
  const formId = useId();
  const form = useForm<HttpRequestFormValues>({
    defaultValues: {
      method: nodeData.method ?? "GET",
      endpoint: nodeData.endpoint ?? "",
      body: nodeData.body ?? "{}",
    },
  });
  const { control, handleSubmit: submitForm, reset } = form;

  useEffect(() => {
    reset({
      method: nodeData.method ?? "GET",
      endpoint: nodeData.endpoint ?? "",
      body: nodeData.body ?? "{}",
    });
  }, [reset, nodeData.method, nodeData.endpoint, nodeData.body]);

  const description = nodeData.endpoint
    ? `${nodeData.method || "GET"} : ${nodeData.endpoint}`
    : "Not configured";

  const handleSubmit = (values: HttpRequestFormValues) => {
    updateNodeData(props.id, values);
    setOpen(false);
  };

  const nodeStatus = "loading";

  return (
    <>
      <BaseExecution
        {...props}
        id={props.id}
        status={nodeStatus}
        icon={GlobeIcon}
        name='Http Request'
        description={description}
        onSettings={() => setOpen(true)}
        onDoubleClick={() => setOpen(true)}
      />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side='right' className='w-full max-w-md overflow-y-auto'>
          <SheetHeader>
            <SheetTitle>HTTP Request</SheetTitle>
            <SheetDescription>
              Configure the method, endpoint, and request body.
            </SheetDescription>
          </SheetHeader>

          <form className='px-4 pb-4' onSubmit={submitForm(handleSubmit)}>
            <FieldGroup className='gap-5'>
              <Controller
                control={control}
                name='method'
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={`${formId}-method`}>Method</FieldLabel>
                    <Select
                      items={httpMethods}
                      value={field.value}
                      onValueChange={(value) => {
                        if (value !== null) {
                          field.onChange(value);
                        }
                      }}
                    >
                      <SelectTrigger
                        id={`${formId}-method`}
                        aria-invalid={fieldState.invalid}
                        className='w-full'
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {httpMethods.map((method) => (
                            <SelectItem key={method.value} value={method.value}>
                              {method.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                control={control}
                name='endpoint'
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={`${formId}-endpoint`}>
                      Endpoint
                    </FieldLabel>
                    <Input
                      {...field}
                      id={`${formId}-endpoint`}
                      aria-invalid={fieldState.invalid}
                      placeholder='https://api.example.com/users'
                    />
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                control={control}
                name='body'
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={`${formId}-body`}>
                      Request body
                    </FieldLabel>
                    <Textarea
                      {...field}
                      id={`${formId}-body`}
                      aria-invalid={fieldState.invalid}
                      placeholder={'{\n  "key": "value"\n}'}
                      rows={8}
                      className='w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'
                    />
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Button type='submit' className='w-full'>
                Save
              </Button>
            </FieldGroup>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
});

HttpRequestNode.displayName = "HttpRequestNode";
