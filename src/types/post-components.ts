import type { ReactNode, RefObject } from "react";

import type { NewPostInput, Post } from "@/types/post";

export interface CreatePostFormProps {
  /**
   * Resolves once the attempt has finished, whether it succeeded or failed.
   * Formik uses the returned promise to clear its "submitting" state.
   */
  onSubmit: (input: NewPostInput) => Promise<void>;
  onCancel: () => void;
  /** A message to show when the server request failed. */
  errorMessage?: string | null;
}

export interface FocusFirstInvalidFieldProps {
  formRef: RefObject<HTMLFormElement | null>;
}

export interface CreatePostDialogProps {
  /** Disable the trigger, e.g. until the post list has loaded. */
  disabled?: boolean;
  onCreated: (post: Post) => void;
}

export interface PostsPaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export interface PostsSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export interface PostsStatsProps {
  /** Undefined while the first request is still in flight. */
  posts: Post[] | undefined;
}

export interface PostsTableProps {
  posts: Post[];
  /** Screen-reader summary of what the table currently shows. */
  caption: string;
  /** Row to emphasise, e.g. the post that was just created. */
  highlightedId?: number | null;
}

export interface PostsTableSkeletonProps {
  rows?: number;
}

export interface PostsErrorStateProps {
  message: string;
  onRetry: () => void;
}

export interface PostsEmptyStateProps {
  title: string;
  description: string;
  /** Optional call to action, e.g. a "Clear search" button. */
  children?: ReactNode;
}