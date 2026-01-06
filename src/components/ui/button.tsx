import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 active:scale-[0.96]",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-br from-primary to-primary/90 text-white hover:from-primary/90 hover:to-primary/80 shadow-xl rounded-2xl",
        destructive: "bg-gradient-to-br from-destructive to-destructive/90 text-white hover:from-destructive/90 hover:to-destructive/80 shadow-xl rounded-2xl",
        outline: "border-2 border-primary/30 bg-transparent hover:bg-primary/10 hover:border-primary rounded-2xl",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-2xl",
        ghost: "hover:bg-primary/10 hover:text-primary rounded-2xl",
        link: "text-primary underline-offset-4 hover:underline",
        // Custom variants for the app
        next: "bg-gradient-to-r from-primary via-primary to-orange-600 text-white font-display tracking-tight shadow-[0_0_40px_hsl(24,95%,53%/0.5)] hover:shadow-[0_0_60px_hsl(24,95%,53%/0.7)] rounded-2xl border-2 border-primary/20",
        locked: "bg-gradient-to-br from-success to-success/90 text-white font-display shadow-[0_0_30px_hsl(142,72%,45%/0.4)] rounded-2xl",
        action: "bg-primary/10 text-primary hover:bg-primary hover:text-white font-bold rounded-xl border border-primary/30",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8",
        xl: "h-20 px-12",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
