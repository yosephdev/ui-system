import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";
import { Spinner } from "@/ui/spinner/spinner";
import { buttonVariants, type ButtonVariants } from "./button.variants";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariants {
  /** Render as the child element (e.g. an <a> or router <Link>) while keeping button styles. */
  asChild?: boolean;
  /** Shows spinner, disables interaction, preserves width. Announces busy to assistive tech. */
  isLoading?: boolean;
  /** Icon rendered before the label. */
  leadingIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild, isLoading, leadingIcon, children, disabled, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        data-loading={isLoading || undefined}
        {...props}
      >
        {/* asChild requires a single child element — pass it through untouched.
            leadingIcon/loading decoration only applies to the native <button>. */}
        {asChild ? (
          children
        ) : isLoading ? (
          <>
            <Spinner className="size-4" aria-hidden />
            {children}
          </>
        ) : (
          <>
            {leadingIcon}
            {children}
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";
