import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { selectedWins } from "@/data/site";

export function SelectedWins() {
  return (
    <Section>
      <Container>
        <Reveal className="space-y-12">
          <SectionHeading
            eyebrow="Selected Wins"
            title="Signals of shipped work."
            description="A concise view of the kinds of outcomes Carlo has already delivered across product, engineering, and execution."
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {selectedWins.map((item, index) => (
              <Card key={item} className="h-full p-5">
                <p className="font-display text-3xl text-white/85">0{index + 1}</p>
                <p className="mt-5 text-base leading-7 text-slate-300">{item}</p>
              </Card>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
