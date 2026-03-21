import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { heroChips, heroMetrics, siteConfig } from "@/data/site";

export function Hero() {
  return (
    <Section className="pb-16 pt-14 sm:pb-18 lg:pb-20 lg:pt-20">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="space-y-8">
            <Reveal className="space-y-6">
              <Badge variant="accent">Carlo Pontillas</Badge>
              <div className="space-y-6">
                <p className="font-display text-sm uppercase tracking-[0.3em] text-slate-400">
                  Product-Focused Software Engineer
                </p>
                <h1 className="max-w-4xl font-display text-5xl leading-[0.94] text-white sm:text-6xl lg:text-7xl">
                  I build products that move from idea to launch.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                  Software engineer focused on mobile apps, backend systems, and AI-assisted
                  workflows. I turn concepts into real, usable products—end to end.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button href="#projects" size="lg">
                View Projects
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                Contact Me
              </Button>
              <Button href={siteConfig.resumeHref} variant="ghost" size="lg" download>
                Download Resume
              </Button>
            </Reveal>

            <Reveal delay={0.16} className="flex flex-wrap gap-3">
              {heroChips.map((chip) => (
                <Badge key={chip}>{chip}</Badge>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.12} className="relative">
            <div className="absolute inset-x-10 top-10 h-56 rounded-full bg-teal-300/10 blur-3xl" />
            <Card variant="glass" className="relative overflow-hidden p-6 sm:p-7">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(94,231,210,0.12),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.05),transparent)]" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Build Flow</p>
                    <p className="mt-2 font-display text-2xl text-white">From rough concept to shipped system</p>
                  </div>
                  <Badge variant="accent">Execution First</Badge>
                </div>

                <div className="grid items-start gap-4 sm:grid-cols-[1.15fr_0.85fr]">
                  <Card className="self-start overflow-hidden bg-white/[0.04] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                          Build process
                        </p>
                        <p className="mt-2 text-lg font-medium text-white">From idea to launch</p>
                      </div>
                      <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_8px_rgba(94,231,210,0.16)]" />
                    </div>
                    <div className="mt-6 space-y-2">
                      {["User problem", "MVP architecture", "Launch pipeline"].map((item, index, items) => (
                        <div key={item} className="space-y-2">
                          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                            <span className="text-sm text-slate-200">{item}</span>
                            <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                              0{index + 1}
                            </span>
                          </div>
                          {index < items.length - 1 ? (
                            <div className="flex justify-center py-1">
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-500">
                                ↓
                              </span>
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </Card>

                  <div className="grid gap-4">
                    <Card className="bg-white/[0.04] p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Current focus</p>
                      <p className="mt-3 text-base font-medium leading-8 text-white">
                        Mobile, backend, and AI-assisted workflows working as one system.
                      </p>
                    </Card>
                    <Card className="bg-white/[0.04] p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Launch posture</p>
                      <p className="mt-3 text-base font-medium leading-8 text-white">
                        Calm interfaces. Real constraints. Production-ready decisions.
                      </p>
                    </Card>
                  </div>
                </div>

                <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
                  {heroMetrics.map((metric) => (
                    <Card key={metric.label} className="bg-white/[0.04] p-4">
                      <p className="font-display text-3xl text-white">{metric.value}</p>
                      <p className="mt-3 text-sm font-medium text-slate-100">{metric.label}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{metric.detail}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
