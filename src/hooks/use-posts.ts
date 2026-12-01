import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createPost, fetchPosts } from "@/lib/api/posts";
import { resolveUniqueId } from "@/lib/posts";
import type { NewPostInput, Post } from "@/types/post";

export const postsKeys = {
  all: ["posts"] as const,
};

export function usePosts() {
  return useQuery({
    queryKey: postsKeys.all,
    queryFn: ({ signal }) => fetchPosts(signal),
    // JSONPlaceholder never persists writes. If this query refetched in the
    // background it would overwrite our cache and the newly created post would
    // vanish, so the list is treated as fresh for the lifetime of the session.
    // The explicit "Retry" button still refetches on demand.
    staleTime: Infinity,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation<Post, Error, NewPostInput>({
    mutationFn: async (input) => {
      const created = await createPost(input);
      const existing = queryClient.getQueryData<Post[]>(postsKeys.all) ?? [];
      return { ...created, id: resolveUniqueId(created.id, existing) };
    },
    onSuccess: (created) => {
      // The server won't return the new post from GET /posts, so we put it at
      // the top of the cached list ourselves.
      queryClient.setQueryData<Post[]>(postsKeys.all, (existing) => [
        created,
        ...(existing ?? []),
      ]);
    },
  });
}
