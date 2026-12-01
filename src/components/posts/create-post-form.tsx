"use client";

import { useEffect, useRef } from "react";
import { Formik, useFormikContext } from "formik";
import { CircleAlertIcon, LoaderCircleIcon } from "lucide-react";

import { FormField, FormTextarea } from "@/components/form/form-field";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  createPostSchema,
  postFormInitialValues,
  USER_ID_MAX,
  USER_ID_MIN,
  type PostFormValues,
} from "@/lib/validation/post";
import type { NewPostInput } from "@/types/post";

interface CreatePostFormProps {
  /**
   * Resolves once the attempt has finished, whether it succeeded or failed.
   * Formik uses the returned promise to clear its "submitting" state.
   */
  onSubmit: (input: NewPostInput) => Promise<void>;
  onCancel: () => void;
  /** A message to show when the server request failed. */
  errorMessage?: string | null;
}

/**
 * After a failed submit attempt, move keyboard focus to the first invalid
 * field so keyboard and screen-reader users land on the problem. It fires once
 * per attempt, so it never steals focus while the user is correcting a field.
 */
function FocusFirstInvalidField({
  formRef,
}: {
  formRef: React.RefObject<HTMLFormElement | null>;
}) {
  const { submitCount, isSubmitting, isValid } =
    useFormikContext<PostFormValues>();
  const handledAttempt = useRef(0);

  useEffect(() => {
    if (isSubmitting || submitCount === handledAttempt.current) return;
    handledAttempt.current = submitCount;

    if (!isValid) {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [formRef, isSubmitting, isValid, submitCount]);

  return null;
}

export function CreatePostForm({
  onSubmit,
  onCancel,
  errorMessage,
}: CreatePostFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <Formik<PostFormValues>
      initialValues={postFormInitialValues}
      validationSchema={createPostSchema}
      onSubmit={async (values) => {
        await onSubmit({
          title: values.title.trim(),
          body: values.body.trim(),
          userId: Number(values.userId),
        });
      }}
    >
      {({ handleSubmit, isSubmitting }) => (
        // noValidate: Yup owns validation, so we skip the browser's own popups
        // and show our consistent messages under each field instead.
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          <FocusFirstInvalidField formRef={formRef} />

          <FormField
            name="title"
            label="Title"
            type="text"
            autoComplete="off"
            hint="3 to 100 characters."
          />

          <FormTextarea
            name="body"
            label="Body"
            rows={5}
            hint="At least 10 characters."
          />

          <FormField
            name="userId"
            label="User ID"
            type="number"
            inputMode="numeric"
            min={USER_ID_MIN}
            max={USER_ID_MAX}
            step={1}
            autoComplete="off"
            hint={`A whole number from ${USER_ID_MIN} to ${USER_ID_MAX}.`}
            className="sm:max-w-40"
          />

          {errorMessage && (
            <Alert variant="destructive">
              <CircleAlertIcon aria-hidden="true" />
              <AlertTitle>Couldn&apos;t create the post</AlertTitle>
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <LoaderCircleIcon
                    className="animate-spin"
                    aria-hidden="true"
                  />
                  Creating…
                </>
              ) : (
                "Create post"
              )}
            </Button>
          </div>
        </form>
      )}
    </Formik>
  );
}
