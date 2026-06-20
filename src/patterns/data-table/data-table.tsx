import { cn } from "@/lib/cn";
import { Button } from "@/ui/button";
import { Skeleton } from "@/ui/skeleton/skeleton";
import { EmptyState } from "@/ui/empty-state/empty-state";
import { useSort } from "./use-sort";
import type { DataTableProps } from "./data-table.types";

const hideClass = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
} as const;

/**
 * Generic, typed table that internally orchestrates every async state —
 * loading skeletons, error-with-retry, empty-with-CTA, and sortable data —
 * so product engineers never re-implement them per screen.
 */
export function DataTable<T>({
  data,
  columns,
  getRowId,
  isLoading,
  error,
  onRetry,
  onRowClick,
  empty,
  caption,
  loadingRows = 5,
}: DataTableProps<T>) {
  const { sorted, sort, toggle } = useSort(data, columns);

  // Error state: highest priority, actionable.
  if (error) {
    return (
      <div className="rounded-[--radius] border border-[--border] bg-[--surface]">
        <EmptyState
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
          }
          title="Couldn't load data"
          description={error.message}
          action={onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>}
        />
      </div>
    );
  }

  const isEmpty = !isLoading && (!sorted || sorted.length === 0);

  return (
    <div className="w-full overflow-x-auto rounded-[--radius] border border-[--border] bg-[--surface]">
      <table className="w-full border-collapse text-sm" aria-busy={isLoading || undefined}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-[--border]">
            {columns.map((col) => {
              const isSorted = sort?.id === col.id;
              const sortable = !!col.sortFn;
              return (
                <th
                  key={col.id}
                  scope="col"
                  aria-sort={
                    isSorted ? (sort!.dir === "asc" ? "ascending" : "descending") : sortable ? "none" : undefined
                  }
                  style={{ width: col.width }}
                  className={cn(
                    "px-4 py-3 font-medium text-[--fg-muted]",
                    col.align === "end" ? "text-end" : "text-start",
                    col.hideBelow && hideClass[col.hideBelow],
                  )}
                >
                  {sortable ? (
                    <button
                      type="button"
                      onClick={() => toggle(col.id)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded transition-colors hover:text-[--fg]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--ring]",
                        col.align === "end" && "flex-row-reverse",
                      )}
                    >
                      {col.header}
                      <span aria-hidden className="text-xs opacity-70">
                        {isSorted ? (sort!.dir === "asc" ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {/* Loading state: shape-accurate skeletons. */}
          {isLoading &&
            Array.from({ length: loadingRows }).map((_, i) => (
              <tr key={`sk-${i}`} className="border-b border-[--border] last:border-0">
                {columns.map((col) => (
                  <td key={col.id} className={cn("px-4 py-3", col.hideBelow && hideClass[col.hideBelow])}>
                    <Skeleton
                      className="h-4"
                      style={{ width: `${50 + ((i * 13 + col.id.length * 7) % 40)}%` }}
                    />
                  </td>
                ))}
              </tr>
            ))}

          {/* Data state. */}
          {!isLoading &&
            sorted.map((row) => {
              const interactive = !!onRowClick;
              return (
                <tr
                  key={getRowId(row)}
                  onClick={interactive ? () => onRowClick(row) : undefined}
                  tabIndex={interactive ? 0 : undefined}
                  onKeyDown={
                    interactive
                      ? (e) => {
                          if (e.key === "Enter") onRowClick(row);
                        }
                      : undefined
                  }
                  className={cn(
                    "border-b border-[--border] last:border-0 transition-colors",
                    interactive &&
                      "cursor-pointer hover:bg-[--surface-muted] focus-visible:bg-[--surface-muted] focus-visible:outline-none",
                  )}
                >
                  {columns.map((col) => (
                    <td
                      key={col.id}
                      className={cn(
                        "px-4 py-3 text-[--fg]",
                        col.align === "end" ? "text-end tabular-nums" : "text-start",
                        col.hideBelow && hideClass[col.hideBelow],
                      )}
                    >
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
        </tbody>
      </table>

      {/* Empty state: rendered outside the table grid for proper centering. */}
      {isEmpty && (
        <EmptyState
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          }
          title={empty?.title ?? "Nothing here yet"}
          description={empty?.description ?? "Records will appear here once they exist."}
          action={empty?.action}
        />
      )}
    </div>
  );
}
