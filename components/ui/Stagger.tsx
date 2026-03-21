"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type StaggerGroupProps = Readonly<{
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
}>;

type StaggerItemProps = Readonly<{
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}>;

export function StaggerGroup({
  children,
  className,
  delayChildren = 0.06
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren
          }
        }
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, hover = false }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
        }
      }}
      whileHover={hover ? { y: -6 } : undefined}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
