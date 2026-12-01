import type { Post } from "@/types/post";

/** Collapses whitespace/newlines and shortens text to a single-line preview. */
export function truncateText(text: string, maxLength = 80): string {
  const singleLine = text.replace(/\s+/g, " ").trim();
  if (singleLine.length <= maxLength) return singleLine;
  return `${singleLine.slice(0, maxLength).trimEnd()}…`;
}

/** Case-insensitive title filter. A blank query returns every post. */
export function filterPostsByTitle(posts: Post[], query: string): Post[] {
  const normalised = query.trim().toLowerCase();
  if (!normalised) return posts;
  return posts.filter((post) => post.title.toLowerCase().includes(normalised));
}

/**
 * JSONPlaceholder answers every POST with id 101, so a second new post would
 * collide with the first one (and with React keys). When the id is already
 * taken we hand out the next free one instead.
 */
export function resolveUniqueId(candidate: number, existing: Post[]): number {
  const taken = new Set(existing.map((post) => post.id));
  if (!taken.has(candidate)) return candidate;

  let max = candidate;
  for (const id of taken) {
    if (id > max) max = id;
  }
  return max + 1;
}
