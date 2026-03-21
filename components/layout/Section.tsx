import { cn } from "@/lib/utils";

type SectionProps = Readonly<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}>;

export function Section({ children, className, id }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-28 py-20 sm:py-24 lg:py-28", className)}>
      {children}
    </section>
  );
}
