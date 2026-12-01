import { CircleAlertIcon, InboxIcon, RefreshCwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { glass, gradientButton } from "@/lib/glass";
import { cn } from "@/lib/utils";
import type {
  PostsEmptyStateProps,
  PostsErrorStateProps,
  PostsTableSkeletonProps,
} from "@/types/post-components";

/** Placeholder that mirrors the real table so the page doesn't jump on load. */
export function PostsTableSkeleton({ rows = 10 }: PostsTableSkeletonProps) {
  return (
    <div aria-busy="true">
      <p role="status" className="sr-only">
        Loading posts…
      </p>
      <div
        aria-hidden="true"
        className={cn(
          glass,
          "overflow-hidden rounded-2xl [&_tr]:border-foreground/10",
        )}
      >
        <Table>
          <TableHeader>
            <TableRow className="bg-foreground/4 hover:bg-foreground/4">
              <TableHead className="h-12 w-20 pl-5">ID</TableHead>
              <TableHead className="h-12 w-28">User ID</TableHead>
              <TableHead className="h-12 min-w-56">Title</TableHead>
              <TableHead className="h-12 min-w-72 pr-5">Body</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: rows }, (_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell className="py-4 pl-5">
                  <Skeleton className="h-4 w-8 bg-foreground/10" />
                </TableCell>
                <TableCell className="py-4">
                  <Skeleton className="h-5 w-10 rounded-full bg-foreground/10" />
                </TableCell>
                <TableCell className="py-4">
                  <Skeleton className="h-4 w-4/5 bg-foreground/10" />
                </TableCell>
                <TableCell className="py-4 pr-5">
                  <Skeleton className="h-4 w-full bg-foreground/10" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export function PostsErrorState({ message, onRetry }: PostsErrorStateProps) {
  return (
    <div
      className={cn(
        glass,
        "flex flex-col items-center gap-5 rounded-2xl px-6 py-16 text-center",
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive ring-1 ring-destructive/20"
      >
        <CircleAlertIcon className="size-7" />
      </span>
      <div role="alert" className="max-w-sm space-y-1.5">
        <h2 className="text-lg font-semibold tracking-tight">
          We couldn&apos;t load the posts
        </h2>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      <Button
        onClick={onRetry}
        className={cn(gradientButton, "h-10 rounded-xl px-5")}
      >
        <RefreshCwIcon aria-hidden="true" />
        Retry
      </Button>
    </div>
  );
}

export function PostsEmptyState({
  title,
  description,
  children,
}: PostsEmptyStateProps) {
  return (
    <div
      className={cn(
        glass,
        "flex flex-col items-center gap-5 rounded-2xl border-dashed px-6 py-16 text-center",
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-300"
      >
        <InboxIcon className="size-7" />
      </span>
      <div className="max-w-sm space-y-1.5">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}
