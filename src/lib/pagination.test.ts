import { describe, expect, it } from "vitest";

import { getPageRange } from "@/lib/pagination";

describe("getPageRange", () => {
  it("lists every page when there are 7 or fewer", () => {
    expect(getPageRange(1, 1)).toEqual([1]);
    expect(getPageRange(3, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(getPageRange(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("collapses the tail when near the start", () => {
    expect(getPageRange(1, 10)).toEqual([1, 2, 3, 4, 5, "ellipsis", 10]);
    expect(getPageRange(4, 10)).toEqual([1, 2, 3, 4, 5, "ellipsis", 10]);
  });

  it("collapses both sides when in the middle", () => {
    expect(getPageRange(5, 10)).toEqual([
      1,
      "ellipsis",
      4,
      5,
      6,
      "ellipsis",
      10,
    ]);
  });

  it("collapses the head when near the end", () => {
    expect(getPageRange(7, 10)).toEqual([1, "ellipsis", 6, 7, 8, 9, 10]);
    expect(getPageRange(10, 10)).toEqual([1, "ellipsis", 6, 7, 8, 9, 10]);
  });

  it("always returns 7 entries for long ranges, so the control keeps its width", () => {
    for (let page = 1; page <= 20; page++) {
      expect(getPageRange(page, 20)).toHaveLength(7);
    }
  });
});
