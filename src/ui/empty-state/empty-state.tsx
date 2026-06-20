import { cn } from "@/lib/cn";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/** A real empty state has hierarchy: icon -> headline -> description -> action. */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn("flex flex-col items-center justify-center px-6 py-16 text-center", className)}
    >
      {icon && <div className="mb-4 text-[--fg-muted] [&_svg]:size-10">{icon}</div>}
      <h3 className="font-display text-lg text-[--fg]">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-[--fg-muted]">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
