import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = Readonly<{
  children: ReactNode;
  className?: string;
  variant?: "default" | "glass";
  as?: ElementType;
}>;

export function Card({ children, className, variant = "default", as = "div" }: CardProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        "rounded-2xl border border-white/10 shadow-soft transition-all duration-300",
        variant === "glass" ? "bg-white/[0.06] backdrop-blur-xl" : "bg-white/[0.03]",
        className
      )}
    >
      {children}
    </Component>
  );
}
