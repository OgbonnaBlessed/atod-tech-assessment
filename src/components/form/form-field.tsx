"use client";

import { useId } from "react";
import { useField } from "formik";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { glassInput } from "@/lib/glass";
import { cn } from "@/lib/utils";
import type {
  FieldMessagesProps,
  FormFieldProps,
  FormTextareaProps,
} from "@/types/form";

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

export function FormField({
  name,
  label,
  hint,
  className,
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
        className={cn("h-10 rounded-xl", glassInput, className)}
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

export function FormTextarea({
  name,
  label,
  hint,
  className,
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
        className={cn("rounded-xl", glassInput, className)}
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
