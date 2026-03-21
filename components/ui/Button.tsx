import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

type ButtonProps = Readonly<{
  children: React.ReactNode;
  href: string;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  download?: boolean;
}>;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-accent/40 bg-accent text-slate-950 hover:-translate-y-0.5 hover:bg-accent-bright",
  secondary:
    "border border-white/12 bg-white/[0.05] text-white hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]",
  ghost:
    "border border-transparent bg-transparent text-slate-200 hover:-translate-y-0.5 hover:text-white"
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm"
};

export function Button({
  children,
  href,
  className,
  variant = "primary",
  size = "md",
  download
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center gap-2 rounded-full font-medium tracking-[0.02em] transition-all duration-300",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const isHashLink = href.startsWith("#");
  const shouldUseAnchor = isExternal || isHashLink || download;

  if (shouldUseAnchor) {
    return (
      <a
        href={href}
        download={download}
        target={isExternal && !href.startsWith("mailto:") ? "_blank" : undefined}
        rel={isExternal && !href.startsWith("mailto:") ? "noreferrer" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
