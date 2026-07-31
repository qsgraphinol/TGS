import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "w-full rounded-[10px] border border-line bg-card px-[15px] py-[13px] font-sans text-[15px] text-ink transition-shadow placeholder:text-mute focus:border-leaf focus:outline-none focus:ring-[3px] focus:ring-leaf/20 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-accent aria-invalid:ring-accent/20",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
