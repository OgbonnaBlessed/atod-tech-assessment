export type PageItem = number | "ellipsis";

/**
 * Builds the list of page buttons to render, e.g. [1, "ellipsis", 4, 5, 6,
 * "ellipsis", 10]. Always returns at most 7 entries so the control keeps a
 * stable width as the user moves between pages.
 */
export function getPageRange(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", total];
  }

  if (current >= total - 3) {
    return [1, "ellipsis", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [1, "ellipsis", current - 1, current, current + 1, "ellipsis", total];
}
