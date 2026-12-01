import type { ComponentProps } from "react";

/** Props Formik owns, so callers can't override them by accident. */
export type ManagedProps =
  | "name"
  | "id"
  | "value"
  | "defaultValue"
  | "onChange"
  | "onBlur"
  | "aria-invalid"
  | "aria-describedby";

export interface FieldMessagesProps {
  hint?: string;
  hintId?: string;
  error?: string;
  errorId?: string;
}

export interface FormFieldProps extends Omit<
  ComponentProps<"input">,
  ManagedProps
> {
  name: string;
  label: string;
  hint?: string;
}

export interface FormTextareaProps extends Omit<
  ComponentProps<"textarea">,
  ManagedProps
> {
  name: string;
  label: string;
  hint?: string;
}
