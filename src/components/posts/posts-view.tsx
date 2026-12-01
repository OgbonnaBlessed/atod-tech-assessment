"use client";

import { useState } from "react";
import { CircleCheckIcon, XIcon } from "lucide-react";

import { CreatePostDialog } from "@/components/posts/create-post-dialog";
import { PostsPagination } from "@/components/posts/posts-pagination";
import { PostsSearch } from "@/components/posts/posts-search";
import { PostsStats } from "@/components/posts/posts-stats";
import {
  PostsEmptyState,
  PostsErrorState,
  PostsTableSkeleton,
} from "@/components/posts/posts-states";
import { PostsTable } from "@/components/posts/posts-table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { usePosts } from "@/hooks/use-posts";
import { getErrorMessage } from "@/lib/errors";
import { filterPostsByTitle } from "@/lib/posts";
import type { Post } from "@/types/post";

const PAGE_SIZE = 10;

export function PostsView() {
  const {
    data: posts,
    isPending,
    isError,
    isSuccess,
    error,
    refetch,
  } = usePosts();
  const [requestedPage, setRequestedPage] = useState(1);
  const [search, setSearch] = useState("");
  const [createdPost, setCreatedPost] = useState<Post | null>(null);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setRequestedPage(1);
  };

  const handleCreated = (post: Post) => {
    // The new post is first in the list, so go to page 1 with no filter active
    // to make sure the user can actually see it.
    setSearch("");
    setRequestedPage(1);
    setCreatedPost(post);
  };

  const hasPosts = (posts?.length ?? 0) > 0;

  const renderContent = () => {
    if (isPending) return <PostsTableSkeleton />;

    if (isError) {
      return (
        <PostsErrorState
          message={getErrorMessage(error)}
          onRetry={() => void refetch()}
        />
      );
    }

    const list = posts ?? [];

    if (list.length === 0) {
      return (
        <PostsEmptyState
          title="No posts yet"
          description="There's nothing to show right now. Use “Create post” to add the first one."
        />
      );
    }

    const filtered = filterPostsByTitle(list, search);

    if (filtered.length === 0) {
      return (
        <PostsEmptyState
          title="No matching posts"
          description={`Nothing has a title containing "${search.trim()}". Try a different search.`}
        >
          <Button variant="outline" onClick={() => handleSearchChange("")}>
            Clear search
          </Button>
        </PostsEmptyState>
      );
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    // Derived rather than stored, so the page can never point past the end.
    const page = Math.min(requestedPage, totalPages);
    const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
      <div className="space-y-4">
        <PostsTable
          posts={pageItems}
          caption={`Posts, page ${page} of ${totalPages}`}
          highlightedId={createdPost?.id}
        />
        <PostsPagination
          page={page}
          totalPages={totalPages}
          totalItems={filtered.length}
          pageSize={PAGE_SIZE}
          onPageChange={setRequestedPage}
        />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Posts</h1>
          <p className="text-muted-foreground">
            Browse every post and add new ones.
          </p>
        </div>
        {/* Only enabled once the list is loaded: the new post is merged into
            that cached list, so creating before it exists would lose posts. */}
        <CreatePostDialog disabled={!isSuccess} onCreated={handleCreated} />
      </header>

      {createdPost && (
        <Alert variant="success" role="status" className="pr-12">
          <CircleCheckIcon aria-hidden="true" />
          <AlertTitle>Post created</AlertTitle>
          <AlertDescription>
            &ldquo;{createdPost.title}&rdquo; was added to the top of the table.
          </AlertDescription>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 size-7 hover:bg-success/15 hover:text-success"
            onClick={() => setCreatedPost(null)}
            aria-label="Dismiss message"
          >
            <XIcon aria-hidden="true" />
          </Button>
        </Alert>
      )}

      <PostsStats posts={posts} />

      {hasPosts && <PostsSearch value={search} onChange={handleSearchChange} />}

      {renderContent()}
    </div>
  );
}
