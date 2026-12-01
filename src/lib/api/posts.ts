import { apiClient } from "@/lib/axios";
import type { NewPostInput, Post } from "@/types/post";

/** GET /posts */
export async function fetchPosts(signal?: AbortSignal): Promise<Post[]> {
  const { data } = await apiClient.get<Post[]>("/posts", { signal });
  return data;
}

/** POST /posts. JSONPlaceholder echoes the payload back with id 101. */
export async function createPost(input: NewPostInput): Promise<Post> {
  const { data } = await apiClient.post<Post>("/posts", input);
  return data;
}
