import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { glass } from "@/lib/glass";
import { truncateText } from "@/lib/posts";
import { cn } from "@/lib/utils";
import type { PostsTableProps } from "@/types/post-components";

export function PostsTable({
  posts,
  caption,
  highlightedId = null,
}: PostsTableProps) {
  return (
    <div
      className={cn(
        glass,
        "overflow-hidden rounded-2xl [&_tr]:border-foreground/10",
      )}
    >
      <Table>
        <TableCaption className="sr-only">{caption}</TableCaption>
        <TableHeader>
          <TableRow className="bg-foreground/4 hover:bg-foreground/4">
            <TableHead className="h-12 w-20 pl-5">ID</TableHead>
            <TableHead className="h-12 w-28">User ID</TableHead>
            <TableHead className="h-12 min-w-56">Title</TableHead>
            <TableHead className="h-12 min-w-72 pr-5">Body</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((post) => {
            const isHighlighted = post.id === highlightedId;

            return (
              <TableRow
                key={post.id}
                className={cn(
                  "transition-colors hover:bg-white/50 dark:hover:bg-white/6",
                  isHighlighted &&
                    "bg-violet-500/10 shadow-[inset_3px_0_0_0_var(--color-violet-500)] hover:bg-violet-500/15 dark:hover:bg-violet-500/15",
                )}
              >
                <TableHead
                  scope="row"
                  className="h-auto bg-transparent py-4 pl-5 text-sm font-normal tracking-normal text-muted-foreground normal-case tabular-nums"
                >
                  {post.id}
                </TableHead>
                <TableCell className="py-4">
                  <span className="inline-flex min-w-8 justify-center rounded-full bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-700 tabular-nums dark:bg-violet-400/15 dark:text-violet-200">
                    {post.userId}
                  </span>
                </TableCell>
                <TableCell className="py-4 font-medium">
                  {post.title}
                  {isHighlighted && (
                    <span className="ml-2 inline-flex rounded-full bg-linear-to-r from-violet-600 to-sky-600 px-2 py-0.5 align-middle text-[0.6875rem] font-semibold text-white">
                      New
                    </span>
                  )}
                </TableCell>
                <TableCell className="py-4 pr-5 text-muted-foreground">
                  {truncateText(post.body, 90)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
