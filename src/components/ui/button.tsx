"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-ink-900 text-white hover:bg-ink-800 shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]",
        brand:
          "bg-brand-600 text-white hover:bg-brand-700 shadow-soft",
        outline:
          "border border-border-strong bg-transparent text-ink-900 hover:bg-surface-muted",
        ghost: "bg-transparent text-ink-900 hover:bg-surface-muted",
        subtle: "bg-surface-muted text-ink-900 hover:bg-surface-sunken",
        link: "bg-transparent underline-offset-4 hover:underline text-ink-900 px-0",
        danger: "bg-error text-white hover:opacity-90",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6",
        lg: "h-13 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
