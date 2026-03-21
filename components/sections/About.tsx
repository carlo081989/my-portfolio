import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutFocusAreas } from "@/data/site";

export function About() {
  return (
    <Section id="about">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <Reveal className="space-y-8">
            <SectionHeading
              eyebrow="About"
              title="Engineering with product sense and execution discipline."
              description="I focus on building usable systems that feel coherent from the first interaction to the backend logic underneath."
            />

            <div className="space-y-6">
              <p className="section-copy">
                I’m a software engineer focused on building digital products that solve
                real-world problems. My work spans mobile apps, backend systems, and
                AI-powered workflows.
              </p>
              <p className="section-copy">
                I specialize in turning rough ideas into functional, production-ready
                applications—from product design and architecture to deployment and
                iteration.
              </p>
              <p className="section-copy">
                I’m strongest where engineering, product thinking, and execution overlap.
                I don’t just build features—I build complete systems that people can
                actually use.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="grid gap-4 sm:grid-cols-2">
            {aboutFocusAreas.map((area) => (
              <Card key={area.title} className="flex h-full flex-col justify-between p-6 hover:border-white/15 hover:bg-white/[0.05]">
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-accent">{area.title}</p>
                  <p className="text-base leading-7 text-slate-300">{area.body}</p>
                </div>
              </Card>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
