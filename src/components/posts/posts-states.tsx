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

/** Placeholder that mirrors the real table so the page doesn't jump on load. */
export function PostsTableSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <div aria-busy="true">
      <p role="status" className="sr-only">
        Loading posts…
      </p>
      <div aria-hidden="true" className="rounded-xl border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-20">ID</TableHead>
              <TableHead className="w-24">User ID</TableHead>
              <TableHead className="min-w-56">Title</TableHead>
              <TableHead className="min-w-72">Body</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: rows }, (_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell>
                  <Skeleton className="h-4 w-8" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-8" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-4/5" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-full" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

interface PostsErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function PostsErrorState({ message, onRetry }: PostsErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border bg-card px-6 py-14 text-center shadow-xs">
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive"
      >
        <CircleAlertIcon className="size-6" />
      </span>
      <div role="alert" className="max-w-sm space-y-1">
        <h2 className="text-base font-semibold">
          We couldn&apos;t load the posts
        </h2>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      <Button onClick={onRetry}>
        <RefreshCwIcon aria-hidden="true" />
        Retry
      </Button>
    </div>
  );
}

interface PostsEmptyStateProps {
  title: string;
  description: string;
  /** Optional call to action, e.g. a "Clear search" button. */
  children?: React.ReactNode;
}

export function PostsEmptyState({
  title,
  description,
  children,
}: PostsEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed bg-card px-6 py-14 text-center">
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground"
      >
        <InboxIcon className="size-6" />
      </span>
      <div className="max-w-sm space-y-1">
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}
