"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";

import { CreatePostForm } from "@/components/posts/create-post-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCreatePost } from "@/hooks/use-posts";
import { getErrorMessage } from "@/lib/errors";
import { glassStrong, gradientButton } from "@/lib/glass";
import { cn } from "@/lib/utils";
import type { CreatePostDialogProps } from "@/types/post-components";
import type { NewPostInput } from "@/types/post";

export function CreatePostDialog({
  disabled,
  onCreated,
}: CreatePostDialogProps) {
  const [open, setOpen] = useState(false);
  const createPost = useCreatePost();

  const handleOpenChange = (nextOpen: boolean) => {
    // Don't let Escape, the X button or an outside click discard the form while
    // a request is in flight.
    if (!nextOpen && createPost.isPending) return;

    setOpen(nextOpen);
    // Clear any previous error/success state whenever the dialog opens or closes.
    createPost.reset();
  };

  const handleSubmit = async (input: NewPostInput) => {
    try {
      const post = await createPost.mutateAsync(input);
      // Closing unmounts the form, which is what resets its fields.
      setOpen(false);
      onCreated(post);
    } catch {
      // The failure is exposed via `createPost.error` and rendered inside the
      // form. The dialog stays open with the user's input intact.
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            disabled={disabled}
            className={cn(
              gradientButton,
              "h-10 w-full rounded-xl px-5 sm:w-auto",
            )}
          >
            <PlusIcon aria-hidden="true" />
            Create post
          </Button>
        }
      />

      <DialogContent
        className={cn(glassStrong, "gap-6 rounded-2xl p-6 sm:max-w-lg sm:p-7")}
      >
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-xl tracking-tight">
            Create post
          </DialogTitle>
          <DialogDescription>
            Add a new post. All fields are required.
          </DialogDescription>
        </DialogHeader>

        <CreatePostForm
          onSubmit={handleSubmit}
          onCancel={() => handleOpenChange(false)}
          errorMessage={
            createPost.isError ? getErrorMessage(createPost.error) : null
          }
        />
      </DialogContent>
    </Dialog>
  );
}
