import { cn } from "@/lib/utils";

type BadgeProps = Readonly<{
  children: React.ReactNode;
  className?: string;
  variant?: "neutral" | "accent" | "success";
}>;

const variantClasses = {
  neutral: "border-white/10 bg-white/[0.04] text-slate-200",
  accent: "border-accent/25 bg-accent/10 text-accent-bright",
  success: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
};

export function Badge({ children, className, variant = "neutral" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em]",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
