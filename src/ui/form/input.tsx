import { forwardRef } from "react";
import { cn } from "@/lib/cn";
import { useFieldControl } from "./field";

const controlClass =
  "w-full rounded-[--radius] border border-[--border] bg-[--surface] px-3 text-sm text-[--fg] " +
  "placeholder:text-[--fg-muted] transition-colors " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--ring] focus-visible:ring-offset-2 focus-visible:ring-offset-[--bg] " +
  "disabled:cursor-not-allowed disabled:opacity-50 " +
  "aria-[invalid=true]:border-[--danger] aria-[invalid=true]:focus-visible:ring-[--danger]";

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    const field = useFieldControl();
    return <input ref={ref} className={cn(controlClass, "h-10", className)} {...props} {...field} />;
  },
);
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  const field = useFieldControl();
  return (
    <textarea ref={ref} className={cn(controlClass, "min-h-20 resize-y py-2", className)} {...props} {...field} />
  );
});
Textarea.displayName = "Textarea";
