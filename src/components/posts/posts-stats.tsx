import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { Post } from "@/types/post";

interface PostsStatsProps {
  /** Undefined while the first request is still in flight. */
  posts: Post[] | undefined;
}

export function PostsStats({ posts }: PostsStatsProps) {
  const totalPosts = posts?.length;
  const totalAuthors = posts
    ? new Set(posts.map((post) => post.userId)).size
    : undefined;

  return (
    <section
      aria-label="Summary"
      className="grid grid-cols-2 gap-4 sm:max-w-lg"
    >
      <Card>
        <CardTitle>Total posts</CardTitle>
        <CardContent className="tabular-nums">{totalPosts ?? "–"}</CardContent>
      </Card>
      <Card>
        <CardTitle>Authors</CardTitle>
        <CardContent className="tabular-nums">
          {totalAuthors ?? "–"}
        </CardContent>
      </Card>
    </section>
  );
}
