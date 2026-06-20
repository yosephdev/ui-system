import { useId, useMemo, useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";

export interface ComboboxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  className?: string;
  /** Accessible label for the control when no visible <label> is wired up. */
  "aria-label"?: string;
}

/**
 * Single-select combobox with type-ahead filtering and full keyboard support:
 * ArrowUp/Down move the active option, Enter selects, Escape closes, Home/End jump.
 * Uses `aria-activedescendant` (focus stays in the input) per the WAI-ARIA combobox pattern.
 */
export function Combobox({
  options,
  value,
  defaultValue = "",
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No results found",
  disabled,
  className,
  "aria-label": ariaLabel,
}: ComboboxProps) {
  const [selected, setSelected] = useControllable({ value, defaultValue, onChange });
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const selectedLabel = options.find((o) => o.value === selected)?.label;

  const commit = (opt: ComboboxOption) => {
    if (opt.disabled) return;
    setSelected(opt.value);
    setOpen(false);
    setQuery("");
  };

  const moveActive = (delta: number) => {
    if (filtered.length === 0) return;
    setActiveIndex((i) => {
      let next = i;
      for (let step = 0; step < filtered.length; step++) {
        next = (next + delta + filtered.length) % filtered.length;
        if (!filtered[next]?.disabled) return next;
      }
      return i;
    });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) setOpen(true);
        else moveActive(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) setOpen(true);
        else moveActive(-1);
        break;
      case "Home":
        if (open) { e.preventDefault(); setActiveIndex(0); }
        break;
      case "End":
        if (open) { e.preventDefault(); setActiveIndex(filtered.length - 1); }
        break;
      case "Enter":
        if (open && filtered[activeIndex]) {
          e.preventDefault();
          commit(filtered[activeIndex]);
        }
        break;
      case "Escape":
        if (open) { e.preventDefault(); setOpen(false); setQuery(""); }
        break;
    }
  };

  return (
    <Popover.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) { setQuery(""); setActiveIndex(0); }
      }}
    >
      <Popover.Trigger asChild>
        <button
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          className={cn(
            "flex h-10 w-full items-center justify-between gap-2 rounded-[--radius] border border-[--border] bg-[--surface] px-3 text-sm text-[--fg]",
            "transition-colors hover:bg-[--surface-muted] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--ring] focus-visible:ring-offset-2 focus-visible:ring-offset-[--bg]",
            "disabled:pointer-events-none disabled:opacity-50",
            className,
          )}
        >
          <span className={cn("truncate", !selectedLabel && "text-[--fg-muted]")}>
            {selectedLabel ?? placeholder}
          </span>
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-[--fg-muted]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={6}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            inputRef.current?.focus();
          }}
          className="z-50 w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-[--radius] border border-[--border] bg-[--surface] shadow-xl shadow-black/10 animate-content-in"
        >
          <div className="border-b border-[--border] p-2">
            {/* role=combobox per WAI-ARIA; the listbox lives below and is referenced via aria-controls */}
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded={open}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={filtered[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
              onKeyDown={onKeyDown}
              placeholder={searchPlaceholder}
              className="h-8 w-full bg-transparent px-1 text-sm text-[--fg] placeholder:text-[--fg-muted] focus:outline-none"
            />
          </div>

          <ul id={listId} role="listbox" className="max-h-64 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-[--fg-muted]">{emptyText}</li>
            ) : (
              filtered.map((opt, i) => {
                const isActive = i === activeIndex;
                const isSelected = opt.value === selected;
                return (
                  <li
                    key={opt.value}
                    id={`${listId}-opt-${i}`}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={opt.disabled || undefined}
                    onMouseEnter={() => !opt.disabled && setActiveIndex(i)}
                    onClick={() => commit(opt)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-[--fg]",
                      isActive && "bg-[--surface-muted]",
                      opt.disabled && "cursor-not-allowed opacity-40",
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-[--accent]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
