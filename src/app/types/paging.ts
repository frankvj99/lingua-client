// The shape every paged API endpoint returns. Endpoints take ?page=<n>&pageSize=<n>,
// where page >= 1 and 1 <= pageSize <= 100. Out-of-range values get a 400, so only send
// page numbers taken from a pager and a fixed page size per table.
export interface PagedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}
