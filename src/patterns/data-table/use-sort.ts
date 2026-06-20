import { useMemo, useState } from "react";
import type { ColumnDef } from "./data-table.types";

type SortState = { id: string; dir: "asc" | "desc" } | null;

export function useSort<T>(data: T[] | undefined, columns: ColumnDef<T>[]) {
  const [sort, setSort] = useState<SortState>(null);

  const sorted = useMemo(() => {
    if (!data || !sort) return data ?? [];
    const col = columns.find((c) => c.id === sort.id);
    if (!col?.sortFn) return data;
    const next = [...data].sort(col.sortFn);
    return sort.dir === "desc" ? next.reverse() : next;
  }, [data, sort, columns]);

  // asc -> desc -> off
  const toggle = (id: string) =>
    setSort((s) =>
      s?.id === id ? (s.dir === "asc" ? { id, dir: "desc" } : null) : { id, dir: "asc" },
    );

  return { sorted, sort, toggle };
}
