import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/site";

export function Skills() {
  return (
    <Section id="skills" className="relative">
      <Container>
        <Reveal className="space-y-12">
          <SectionHeading
            eyebrow="Skills"
            title="A stack built around shipping full products."
            description="From Flutter interfaces to Firebase architecture and AI-assisted workflow systems, the skill set here is organized around practical delivery."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            {skillGroups.map((group) => (
              <Card
                key={group.title}
                className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.05]"
              >
                <div className="space-y-5">
                  <div className="space-y-3">
                    <p className="font-display text-2xl text-white">{group.title}</p>
                    <p className="text-sm leading-7 text-slate-400">{group.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {group.items.map((item) => (
                      <Pill key={item}>{item}</Pill>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
