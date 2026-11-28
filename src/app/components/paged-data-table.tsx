"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { PagedResult } from "../types/paging";
import DataTable from "./data-table";
import Pager from "./pager";

interface PagedDataTableProps<TData, TValue> {
  // Base of the TanStack Query key; page and pageSize are appended to it.
  queryKey: string;
  fetchPage: (page: number, pageSize: number) => Promise<PagedResult<TData>>;
  // Fixed per table, and must be between 1 and 100.
  pageSize: number;
  columns: ColumnDef<TData, TValue>[];
  caption?: string;
}

// A DataTable backed by a paged endpoint, with a Pager underneath.
export default function PagedDataTable<TData, TValue>({
  queryKey,
  fetchPage,
  pageSize,
  columns,
  caption,
}: PagedDataTableProps<TData, TValue>) {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, isFetching, isPlaceholderData } = useQuery({
    queryKey: [queryKey, page, pageSize],
    queryFn: () => fetchPage(page, pageSize),
    // Keep showing the current page while the next one loads, instead of flashing empty.
    placeholderData: keepPreviousData,
  });

  // A page past the end comes back as 200 with no items (the data changed between
  // requests). Step back to the last page, or to page 1 if the list is now empty.
  // This is set during render rather than in an effect, so the stale empty page is
  // never painted. The Math.min guard makes sure each step moves back, so it can't loop.
  if (data && !isPlaceholderData && data.items.length === 0 && page > 1) {
    setPage(data.totalCount === 0 ? 1 : Math.min(data.totalPages, page - 1));
  }

  if (isLoading) return <p className="text-slate-500 text-sm">Loading...</p>;
  if (isError) return <p className="text-red-600 text-sm">{(error as Error).message || "Something went wrong"}</p>;
  if (!data) return null;

  return (
    <div className="space-y-3">
      <DataTable columns={columns} data={data.items} caption={caption} />
      <Pager result={data} onPageChange={setPage} disabled={isFetching} />
    </div>
  );
}
