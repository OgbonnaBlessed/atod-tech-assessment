import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { truncateText } from "@/lib/posts";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/post";

interface PostsTableProps {
  posts: Post[];
  /** Screen-reader summary of what the table currently shows. */
  caption: string;
  /** Row to emphasise, e.g. the post that was just created. */
  highlightedId?: number | null;
}

export function PostsTable({
  posts,
  caption,
  highlightedId = null,
}: PostsTableProps) {
  return (
    <div className="rounded-xl border bg-card shadow-xs">
      <Table>
        <TableCaption className="sr-only">{caption}</TableCaption>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-20">ID</TableHead>
            <TableHead className="w-24">User ID</TableHead>
            <TableHead className="min-w-56">Title</TableHead>
            <TableHead className="min-w-72">Body</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((post) => {
            const isHighlighted = post.id === highlightedId;

            return (
              <TableRow
                key={post.id}
                className={cn(
                  isHighlighted && "bg-accent/60 hover:bg-accent/60",
                )}
              >
                <TableHead
                  scope="row"
                  className="h-auto bg-transparent py-3 text-sm font-normal tracking-normal text-muted-foreground normal-case tabular-nums"
                >
                  {post.id}
                </TableHead>
                <TableCell className="tabular-nums">{post.userId}</TableCell>
                <TableCell className="font-medium">
                  {post.title}
                  {isHighlighted && (
                    <span className="ml-2 inline-flex rounded-full bg-primary px-2 py-0.5 align-middle text-[0.6875rem] font-semibold text-primary-foreground">
                      New
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">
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
