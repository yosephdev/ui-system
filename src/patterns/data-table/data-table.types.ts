export interface ColumnDef<T> {
  /** Stable key, also used for sort state and React keys. */
  id: string;
  header: React.ReactNode;
  /** Cell renderer. Receives the full row for flexibility. */
  cell: (row: T) => React.ReactNode;
  /** Enable click-to-sort by providing a comparator. */
  sortFn?: (a: T, b: T) => number;
  /** Hide the column below this breakpoint (responsive collapse). */
  hideBelow?: "sm" | "md" | "lg";
  align?: "start" | "end";
  width?: string;
}

export interface DataTableProps<T> {
  data: T[] | undefined;
  columns: ColumnDef<T>[];
  /** Stable row identity — required for correct keys and future selection. */
  getRowId: (row: T) => string;
  isLoading?: boolean;
  error?: Error | null;
  onRetry?: () => void;
  onRowClick?: (row: T) => void;
  empty?: { title: string; description?: string; action?: React.ReactNode };
  caption?: string;
  /** Number of skeleton rows shown while loading. */
  loadingRows?: number;
}
