import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-brand text-white hover:bg-brand-hover",
        secondary: "border border-line-strong bg-surface text-ink hover:border-ink/20 hover:bg-raised",
        dark: "bg-ink text-paper hover:bg-ink/85",
        ghost: "text-ink-2 hover:bg-raised hover:text-ink",
      },
      size: {
        sm: "h-9 rounded-lg px-4 text-[15px]",
        md: "h-11 rounded-lg px-5 text-[15px]",
        lg: "h-12 rounded-lg px-6 text-base",
        icon: "h-12 w-12 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";

export { Button, buttonVariants };
