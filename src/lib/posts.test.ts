import { describe, expect, it } from "vitest";

import { filterPostsByTitle, resolveUniqueId, truncateText } from "@/lib/posts";
import type { Post } from "@/types/post";

const makePost = (id: number, title = `post ${id}`): Post => ({
  id,
  userId: 1,
  title,
  body: "body",
});

describe("truncateText", () => {
  it("returns short text unchanged", () => {
    expect(truncateText("hello", 10)).toBe("hello");
  });

  it("collapses newlines and repeated spaces into a single line", () => {
    expect(truncateText("line one\nline  two")).toBe("line one line two");
  });

  it("shortens long text and adds an ellipsis", () => {
    expect(truncateText("abcdefghij", 5)).toBe("abcde…");
  });

  it("does not leave a dangling space before the ellipsis", () => {
    expect(truncateText("abcd efghij", 5)).toBe("abcd…");
  });
});

describe("filterPostsByTitle", () => {
  const posts = [
    makePost(1, "Sunt aut facere"),
    makePost(2, "qui est esse"),
    makePost(3, "Another FACERE"),
  ];

  it("returns everything for a blank query", () => {
    expect(filterPostsByTitle(posts, "   ")).toEqual(posts);
  });

  it("matches case-insensitively anywhere in the title", () => {
    expect(filterPostsByTitle(posts, "facere").map((p) => p.id)).toEqual([
      1, 3,
    ]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterPostsByTitle(posts, "zzz")).toEqual([]);
  });
});

describe("resolveUniqueId", () => {
  it("keeps the server's id when it is free", () => {
    expect(resolveUniqueId(101, [makePost(1), makePost(100)])).toBe(101);
  });

  it("moves to the next free id when the server's id is taken", () => {
    expect(resolveUniqueId(101, [makePost(101), makePost(1)])).toBe(102);
  });

  it("keeps counting up across repeated creates", () => {
    expect(
      resolveUniqueId(101, [makePost(102), makePost(101), makePost(1)]),
    ).toBe(103);
  });
});
