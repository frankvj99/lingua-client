"use client";

import { PagedResult } from "../types/paging";

interface PagerProps {
  result: Pick<PagedResult<unknown>, "page" | "totalPages" | "totalCount" | "hasPreviousPage" | "hasNextPage">;
  onPageChange: (page: number) => void;
  // True while another page is loading; the buttons are disabled so clicks can't stack up.
  disabled?: boolean;
}

const buttonClass =
  "bg-white text-navy-800 border border-navy-800 text-sm px-3 py-1.5 rounded-md hover:bg-navy-50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white";

// Previous/Next pager for any PagedResult. Page numbers only ever come from the result
// itself, so it never asks the API for a page below 1.
export default function Pager({ result, onPageChange, disabled = false }: PagerProps) {
  const { page, totalPages, totalCount, hasPreviousPage, hasNextPage } = result;
  const itemLabel = totalCount === 1 ? "item" : "items";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
      <span className="tabular-nums">
        {totalCount} {itemLabel}
      </span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={disabled || !hasPreviousPage}
          className={buttonClass}
        >
          Previous
        </button>
        <span className="tabular-nums">
          Page {page} of {Math.max(totalPages, 1)}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={disabled || !hasNextPage}
          className={buttonClass}
        >
          Next
        </button>
      </div>
    </div>
  );
}
