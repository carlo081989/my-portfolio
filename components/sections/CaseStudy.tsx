import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sungayCaseStudy } from "@/data/projects";

function CaseStudyCard({
  title,
  children,
  className = ""
}: Readonly<{
  title: string;
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <Card className={`h-full p-6 sm:p-7 ${className}`}>
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">{title}</p>
        <div className="text-base leading-7 text-slate-300">{children}</div>
      </div>
    </Card>
  );
}

function CaseStudyList({
  items,
  columns = "one"
}: Readonly<{
  items: readonly string[];
  columns?: "one" | "two";
}>) {
  return (
    <ul className={columns === "two" ? "grid gap-3 sm:grid-cols-2" : "grid gap-3"}>
      {items.map((item) => (
        <li key={item} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy() {
  return (
    <Section id="case-study">
      <Container>
        <div className="space-y-6 sm:space-y-8 lg:space-y-10">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
              <div className="space-y-6">
                <Card className="p-6 sm:p-7 lg:p-8">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant="accent">Case Study</Badge>
                      <a
                        href="https://sungay-production.web.app"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex"
                      >
                        <Badge variant="success">Published on Google Play</Badge>
                      </a>
                    </div>

                    <SectionHeading
                      title={sungayCaseStudy.title}
                      description="A closer look at how product thinking, mobile engineering, and backend architecture came together in a location-based social app."
                    />
                  </div>
                </Card>

                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      label: "Platform",
                      value: "Mobile app",
                      detail: "Built and shipped independently."
                    },
                    {
                      label: "Stack",
                      value: "Flutter + Firebase",
                      detail: "Real-time product foundation."
                    },
                    {
                      label: "Focus",
                      value: "Real-world connection",
                      detail: "Location-driven product behavior."
                    }
                  ].map((item) => (
                    <Card key={item.label} className="h-full bg-white/[0.04] p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-3 text-base font-medium text-white">{item.value}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
                    </Card>
                  ))}
                </div>
              </div>

              <Card variant="glass" className="relative overflow-hidden p-6 sm:p-7 lg:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(94,231,210,0.16),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.05),transparent)]" />
                <div className="relative space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="success">Store-ready</Badge>
                    <Badge variant="accent">Location-based system</Badge>
                  </div>

                  <div className="overflow-hidden rounded-[30px] border border-white/10 bg-black/30 p-4">
                  <Image
                    src="/images/sungay-phone-illustration.jpg"
                    alt="Illustration of Sungay on a phone, with a map of people nearby above a list"
                    width={1200}
                    height={1400}
                      className="h-auto w-full rounded-2xl"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <p className="mt-3 text-sm text-slate-400">
                      Illustration, not a product screenshot.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      {
                        title: "Nearby discovery",
                        body: "Location-driven profile surfacing built for real-world context."
                      },
                      {
                        title: "Live backend",
                        body: "Real-time data flow shaped around presence and interaction."
                      },
                      {
                        title: "Full lifecycle",
                        body: "Concept, UX, architecture, build, branding, and deployment."
                      }
                    ].map((item) => (
                      <Card key={item.title} className="bg-white/[0.04] p-4">
                        <p className="text-sm font-medium text-white">{item.title}</p>
                        <p className="mt-3 text-sm leading-6 text-slate-400">{item.body}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <div className="grid gap-6 lg:grid-cols-2">
              <CaseStudyCard title="Problem">{sungayCaseStudy.problem}</CaseStudyCard>
              <CaseStudyCard title="Goal">{sungayCaseStudy.goal}</CaseStudyCard>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
              <CaseStudyCard title="Constraints">
                <CaseStudyList items={sungayCaseStudy.constraints} />
              </CaseStudyCard>

              <CaseStudyCard title="Solution">
                <p>{sungayCaseStudy.solution}</p>
                <div className="mt-4">
                  <CaseStudyList items={sungayCaseStudy.solutionPoints} columns="two" />
                </div>
              </CaseStudyCard>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid gap-6 lg:grid-cols-2">
              <CaseStudyCard title="Key Technical Decisions">
                <CaseStudyList items={sungayCaseStudy.technicalDecisions} />
              </CaseStudyCard>

              <CaseStudyCard title="Outcome">
                <CaseStudyList items={sungayCaseStudy.outcome} />
              </CaseStudyCard>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <CaseStudyCard title="What I Learned">
              <CaseStudyList items={sungayCaseStudy.learnings} columns="two" />
            </CaseStudyCard>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
