import { cn } from "@/lib/cn";
import { VisuallyHidden } from "@/ui/visually-hidden/visually-hidden";

export function Spinner({
  className,
  label = "Loading",
  ...props
}: React.SVGProps<SVGSVGElement> & { label?: string }) {
  return (
    <>
      <svg
        viewBox="0 0 24 24"
        className={cn("animate-spin text-current", className)}
        role="presentation"
        {...props}
      >
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.25" />
        <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <VisuallyHidden>{label}</VisuallyHidden>
    </>
  );
}
