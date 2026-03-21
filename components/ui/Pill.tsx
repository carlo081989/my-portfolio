import { cn } from "@/lib/utils";

type PillProps = Readonly<{
  children: React.ReactNode;
  className?: string;
}>;

export function Pill({ children, className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-200 transition-colors duration-300 hover:border-accent/20 hover:bg-accent/10 hover:text-white",
        className
      )}
    >
      {children}
    </span>
  );
}
