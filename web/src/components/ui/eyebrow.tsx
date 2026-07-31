import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  center,
}: {
  children: React.ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("eyebrow", center && "justify-center", className)}>{children}</div>
  );
}
