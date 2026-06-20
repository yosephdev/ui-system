import { createContext, useContext, useId } from "react";
import { cn } from "@/lib/cn";

interface FieldContextValue {
  controlId: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/**
 * Returns the wiring a form control needs to be accessible. Spread it onto an
 * <input>/<textarea>/<select>. Safe to call outside a <Field> (returns no-ops).
 */
export function useFieldControl() {
  const ctx = useContext(FieldContext);
  if (!ctx) return {} as Record<string, never>;
  return {
    id: ctx.controlId,
    "aria-invalid": ctx.invalid || undefined,
    "aria-describedby": ctx.describedBy,
    "aria-required": ctx.required || undefined,
  };
}

export interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Labelled form field. Owns the id/aria wiring for its control, renders the label,
 * an optional hint, and an error that is announced politely when it appears.
 */
export function Field({ label, hint, error, required = false, className, children }: FieldProps) {
  const base = useId();
  const controlId = `${base}-control`;
  // Only reference ids that are actually rendered below (hint is hidden when an error shows).
  const hintId = hint && !error ? `${base}-hint` : undefined;
  const errorId = error ? `${base}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <FieldContext.Provider value={{ controlId, describedBy, invalid: !!error, required }}>
      <div className={cn("flex flex-col gap-1.5", className)}>
        <label htmlFor={controlId} className="text-sm font-medium text-[--fg]">
          {label}
          {required && (
            <span className="ml-0.5 text-[--danger]" aria-hidden>
              *
            </span>
          )}
        </label>

        {children}

        {hint && !error && (
          <p id={hintId} className="text-xs text-[--fg-muted]">
            {hint}
          </p>
        )}

        {error && (
          <p id={errorId} role="alert" className="flex items-center gap-1 text-xs text-[--danger]">
            <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
            {error}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}
