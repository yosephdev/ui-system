import { createContext, useCallback, useContext, useMemo, useState } from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cn } from "@/lib/cn";

type ToastVariant = "default" | "success" | "danger";

interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  duration: number;
}

interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastContextValue {
  toast: (opts: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Imperative toast API: `const { toast } = useToast()`. Throws if used outside the provider. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

const accentByVariant: Record<ToastVariant, string> = {
  default: "before:bg-[--fg-muted]",
  success: "before:bg-[--success]",
  danger: "before:bg-[--danger]",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((opts: ToastOptions) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [
      ...prev,
      {
        id,
        title: opts.title,
        description: opts.description,
        variant: opts.variant ?? "default",
        duration: opts.duration ?? 4500,
      },
    ]);
  }, []);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        {toasts.map((t) => (
          <ToastPrimitive.Root
            key={t.id}
            duration={t.duration}
            onOpenChange={(open) => {
              if (!open) remove(t.id);
            }}
            className={cn(
              "relative grid grid-cols-[auto_1fr] items-start gap-x-3 overflow-hidden rounded-[--radius] border border-[--border] bg-[--surface] p-4 pl-5 shadow-xl shadow-black/10",
              "before:absolute before:inset-y-0 before:left-0 before:w-1",
              "data-[state=open]:animate-toast-in data-[state=closed]:animate-toast-out data-[swipe=end]:animate-toast-out",
              accentByVariant[t.variant],
            )}
          >
            <span className="col-start-2 row-start-1">
              <ToastPrimitive.Title className="text-sm font-medium text-[--fg]">
                {t.title}
              </ToastPrimitive.Title>
              {t.description && (
                <ToastPrimitive.Description className="mt-0.5 text-sm text-[--fg-muted]">
                  {t.description}
                </ToastPrimitive.Description>
              )}
            </span>
            <ToastPrimitive.Close
              aria-label="Dismiss"
              className="col-start-2 row-start-1 -mr-1 -mt-1 justify-self-end rounded-md p-1 text-[--fg-muted] transition-colors hover:bg-[--surface-muted] hover:text-[--fg]"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-[100] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3 p-4 outline-none sm:bottom-4 sm:right-4" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}
