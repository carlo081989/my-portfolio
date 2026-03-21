import { cn } from "@/lib/utils";

type SectionHeadingProps = Readonly<{
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}>;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl space-y-4", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? <p className="section-copy">{description}</p> : null}
    </div>
  );
}
