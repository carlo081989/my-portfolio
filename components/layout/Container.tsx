import { cn } from "@/lib/utils";

type ContainerProps = Readonly<{
  children: React.ReactNode;
  className?: string;
}>;

export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-6 lg:px-8", className)}>{children}</div>;
}
