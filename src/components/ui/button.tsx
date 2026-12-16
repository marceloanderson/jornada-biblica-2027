import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        warm: "bg-gradient-warm text-primary-foreground shadow-glow hover:opacity-90",
        whatsapp: "bg-whatsapp text-whatsapp-foreground shadow-whatsapp hover:bg-whatsapp/90",
        glass: "glass text-foreground hover:bg-surface-strong",
        completed: "bg-success/15 text-success border border-success/30 hover:bg-success/20",
        actActive: "border border-primary/25 bg-primary/10 text-primary",
        act: "border border-transparent text-muted-foreground hover:bg-surface-strong hover:text-foreground",
        dayActive: "bg-primary text-primary-foreground font-bold shadow-xs",
        dayDone:
          "bg-[oklch(22%_0.05_155/0.65)] text-white border border-primary/30 font-medium shadow-xs hover:bg-[oklch(22%_0.05_155/0.8)]",
        day: "bg-surface text-muted-foreground hover:bg-surface-strong hover:text-foreground",
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90",
        outline:
          "border border-input bg-card shadow-xs hover:bg-secondary hover:text-secondary-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-secondary hover:text-secondary-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
