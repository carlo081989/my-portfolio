"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        isScrolled ? "border-white/10 bg-[#070b10]/75 backdrop-blur-xl" : "border-transparent bg-transparent"
      )}
      animate={{
        boxShadow: isScrolled ? "0 12px 40px -32px rgba(0,0,0,0.9)" : "0 0 0 rgba(0,0,0,0)"
      }}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-lg font-medium tracking-[0.12em] text-white transition-colors duration-300 hover:text-accent"
          >
            Carlo Pontillas
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href={siteConfig.resumeHref} download variant="secondary">
              Resume
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-100 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08] md:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-5 bg-current transition-all duration-300",
                  isOpen && "top-[7px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[7px] h-px w-5 bg-current transition-all duration-300",
                  isOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[14px] h-px w-5 bg-current transition-all duration-300",
                  isOpen && "top-[7px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden md:hidden"
            >
              <div className="mb-5 rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur-xl">
                <nav className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-3 py-3 text-sm text-slate-200 transition-colors duration-300 hover:bg-white/[0.05] hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                  <Button href={siteConfig.resumeHref} download variant="secondary" className="mt-2 w-full justify-center">
                    Resume
                  </Button>
                </nav>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Container>
    </motion.header>
  );
}
