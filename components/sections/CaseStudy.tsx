import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sungayCaseStudy } from "@/data/sungay";

export function CaseStudy() {
  return (
    <Section id="case-study">
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
          <div className="space-y-8">
            <Badge variant="success">Live on Google Play</Badge>
            <SectionHeading
              eyebrow="Case Study"
              title={sungayCaseStudy.title}
              description={sungayCaseStudy.description}
            />
            <p className="max-w-3xl text-base leading-7 text-slate-300">{sungayCaseStudy.summary}</p>
            <dl className="grid gap-6 sm:grid-cols-2">
              {sungayCaseStudy.facts.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="text-sm text-slate-400">{fact.label}</dt>
                  <dd className="text-base leading-7 text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Button href="/case-studies/sungay">Read the case study</Button>
          </div>

          <Card variant="glass" className="p-4">
            <Image
              src="/images/sungay-phone-illustration.jpg"
              alt="Illustration of Sungay on a phone, with a map of people nearby above a list"
              width={1200}
              height={1400}
              className="h-auto w-full rounded-2xl"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <p className="mt-3 text-sm text-slate-400">Illustration, not a product screenshot.</p>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
