import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[--radius]",
    "font-medium select-none transition-[color,background-color,filter,box-shadow] duration-[--dur-fast] ease-[--ease-out]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--ring] focus-visible:ring-offset-2 focus-visible:ring-offset-[--bg]",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-[--accent] text-[--accent-fg] hover:brightness-110 active:brightness-95",
        secondary: "bg-[--surface-muted] text-[--fg] border border-[--border] hover:bg-[--surface]",
        ghost: "text-[--fg] hover:bg-[--surface-muted]",
        danger: "bg-[--danger] text-[--accent-fg] hover:brightness-110 active:brightness-95",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
