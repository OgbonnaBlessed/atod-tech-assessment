"use client";

import { useId } from "react";
import { useField } from "formik";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/**
 * Formik-connected inputs. Each one renders a real <label> tied to the control,
 * shows its validation error underneath, and wires up aria-invalid and
 * aria-describedby so screen readers announce the hint and the error.
 */

function useFormFieldState<Value>(name: string, hint?: string) {
  const [field, meta] = useField<Value>(name);
  const id = useId();

  // Only show an error once the user has interacted with the field (or tried
  // to submit, which marks every field as touched).
  const error = meta.touched && meta.error ? meta.error : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return { field, id, error, hintId, errorId, describedBy };
}

interface FieldMessagesProps {
  hint?: string;
  hintId?: string;
  error?: string;
  errorId?: string;
}

function FieldMessages({ hint, hintId, error, errorId }: FieldMessagesProps) {
  return (
    <>
      {hint && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </>
  );
}

type ManagedProps =
  | "name"
  | "id"
  | "value"
  | "defaultValue"
  | "onChange"
  | "onBlur"
  | "aria-invalid"
  | "aria-describedby";

interface FormFieldProps extends Omit<
  React.ComponentProps<"input">,
  ManagedProps
> {
  name: string;
  label: string;
  hint?: string;
}

export function FormField({
  name,
  label,
  hint,
  ...inputProps
}: FormFieldProps) {
  const { field, id, error, hintId, errorId, describedBy } = useFormFieldState<
    string | number
  >(name, hint);

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        {...inputProps}
        {...field}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      <FieldMessages
        hint={hint}
        hintId={hintId}
        error={error}
        errorId={errorId}
      />
    </div>
  );
}

interface FormTextareaProps extends Omit<
  React.ComponentProps<"textarea">,
  ManagedProps
> {
  name: string;
  label: string;
  hint?: string;
}

export function FormTextarea({
  name,
  label,
  hint,
  ...textareaProps
}: FormTextareaProps) {
  const { field, id, error, hintId, errorId, describedBy } =
    useFormFieldState<string>(name, hint);

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        {...textareaProps}
        {...field}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      <FieldMessages
        hint={hint}
        hintId={hintId}
        error={error}
        errorId={errorId}
      />
    </div>
  );
}
