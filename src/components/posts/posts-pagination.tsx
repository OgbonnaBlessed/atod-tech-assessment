import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getPageRange } from "@/lib/pagination";

interface PostsPaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function PostsPagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PostsPaginationProps) {
  const firstItem = (page - 1) * pageSize + 1;
  const lastItem = Math.min(page * pageSize, totalItems);
  const pages = getPageRange(page, totalPages);

  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing{" "}
        <span className="font-medium text-foreground tabular-nums">
          {firstItem}–{lastItem}
        </span>{" "}
        of{" "}
        <span className="font-medium text-foreground tabular-nums">
          {totalItems}
        </span>{" "}
        posts
      </p>

      <nav aria-label="Pagination">
        <ul className="flex items-center gap-1">
          <li>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              aria-label="Go to previous page"
            >
              <ChevronLeftIcon aria-hidden="true" />
              <span className="hidden sm:inline">Previous</span>
            </Button>
          </li>

          {/* Numbered buttons need room, so phones get a compact "Page x of y". */}
          <li className="px-3 text-sm text-muted-foreground sm:hidden">
            Page {page} of {totalPages}
          </li>

          {pages.map((item, index) =>
            item === "ellipsis" ? (
              <li
                key={`ellipsis-${index}`}
                aria-hidden="true"
                className="hidden w-8 text-center text-muted-foreground sm:block"
              >
                …
              </li>
            ) : (
              <li key={item} className="hidden sm:block">
                <Button
                  variant={item === page ? "default" : "ghost"}
                  size="sm"
                  className="min-w-8 px-2 tabular-nums"
                  onClick={() => onPageChange(item)}
                  aria-label={`Go to page ${item}`}
                  aria-current={item === page ? "page" : undefined}
                >
                  {item}
                </Button>
              </li>
            ),
          )}

          <li>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
              aria-label="Go to next page"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRightIcon aria-hidden="true" />
            </Button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
