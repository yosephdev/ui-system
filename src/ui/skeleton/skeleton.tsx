import { cn } from "@/lib/cn";

/** Loading placeholder. Mirror real content geometry — don't default to generic gray bars. */
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-md bg-[--surface-muted]", className)}
      {...props}
    />
  );
}
