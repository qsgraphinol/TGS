import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 group",
  {
    variants: {
      variant: {
        primary: "bg-forest text-paper hover:bg-forest-d",
        outline: "border border-line bg-card text-ink hover:border-forest hover:text-forest",
        leaf: "bg-leaf text-[oklch(0.2_0.045_160)] hover:bg-[oklch(0.7_0.13_140)]",
        amber: "bg-amber-d text-white hover:bg-[oklch(0.44_0.14_46)]",
        elite: "bg-accent text-white hover:bg-accent-d",
        ghost: "border border-white/30 bg-transparent text-white hover:border-white",
        link: "text-forest font-semibold gap-2 p-0 h-auto",
      },
      size: {
        default: "px-[26px] py-[14px] text-sm",
        sm: "px-5 py-2.5 text-[13px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
