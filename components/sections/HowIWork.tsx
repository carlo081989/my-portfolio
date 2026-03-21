"use client";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import { processSteps } from "@/data/site";

export function HowIWork() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="How I Work"
          title="Execution with clarity, not noise."
          description="I approach building products with a strong bias toward execution and clarity."
        />

        <div className="mt-6">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500">My process:</p>
        </div>

        <StaggerGroup className="relative mt-10 grid gap-5 lg:grid-cols-5">
          <div className="pointer-events-none absolute left-10 right-10 top-8 hidden h-px bg-white/10 lg:block" />
          {processSteps.map((step, index) => (
            <StaggerItem key={step} hover className="relative">
              <Card className="h-full p-6">
                <div className="space-y-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-sm font-semibold text-accent">
                    {index + 1}
                  </div>
                  <p className="text-lg leading-8 text-slate-200">{step}</p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
          I prioritize shipping functional systems over over-engineering.
        </p>
      </Container>
    </Section>
  );
}
