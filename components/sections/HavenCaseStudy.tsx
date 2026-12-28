import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { havenCaseStudy as haven, type TitledText } from "@/data/haven";

function Chapter({
  id,
  title,
  children
}: Readonly<{ id: string; title: string; children: React.ReactNode }>) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-28 gap-8 border-t border-white/10 py-14 sm:py-16 lg:grid-cols-[0.3fr_0.7fr] lg:gap-12 lg:py-20"
    >
      <h2
        id={`${id}-title`}
        className="font-display text-3xl leading-tight text-white sm:text-4xl lg:sticky lg:top-28 lg:self-start"
      >
        {title}
      </h2>
      <div className="min-w-0 space-y-10">{children}</div>
    </section>
  );
}

function Prose({ paragraphs }: Readonly<{ paragraphs: string[] }>) {
  return (
    <div className="max-w-[68ch] space-y-5">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="section-copy">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function BulletList({ items, className = "" }: Readonly<{ items: string[]; className?: string }>) {
  return (
    <ul
      className={`list-disc space-y-2 pl-5 text-base leading-7 text-slate-300 marker:text-accent ${className}`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function TitledItems({ items, className }: Readonly<{ items: TitledText[]; className: string }>) {
  return (
    <div className={className}>
      {items.map((item) => (
        <div key={item.title} className="space-y-2">
          <h3 className="font-display text-xl text-white">{item.title}</h3>
          <p className="text-base leading-7 text-slate-300">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <header className="space-y-10 py-14 sm:py-16 lg:py-20">
      <Link
        href="/#projects"
        className="inline-flex text-sm text-slate-300 transition-colors duration-300 hover:text-white"
      >
        ← All projects
      </Link>

      <div className="max-w-4xl space-y-6">
        <Badge variant="accent">{haven.status}</Badge>
        <div className="space-y-3">
          <h1 className="font-display text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
            {haven.title}
          </h1>
          <p className="text-base text-slate-400">{haven.publicName}</p>
        </div>
        <p className="font-display text-2xl leading-snug text-slate-100 sm:text-3xl">
          {haven.description}
        </p>
      </div>

      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {haven.facts.map((fact) => (
          <div key={fact.label} className="space-y-2">
            <dt className="text-sm text-slate-400">{fact.label}</dt>
            <dd className="text-base leading-7 text-white">{fact.value}</dd>
          </div>
        ))}
        <div className="space-y-2">
          <dt className="text-sm text-slate-400">Role</dt>
          {haven.role ? (
            <dd className="text-base leading-7 text-white">{haven.role}</dd>
          ) : (
            <dd className="rounded-lg border border-dashed border-amber-300/50 px-3 py-2 text-sm leading-6 text-amber-200">
              [{haven.rolePlaceholder}]
            </dd>
          )}
        </div>
      </dl>

      <p className="max-w-[68ch] text-base leading-7 text-slate-400">{haven.statusNote}</p>
    </header>
  );
}

function Architecture() {
  return (
    <figure className="space-y-4">
      <ol>
        {haven.engineering.layers.map((layer, index) => (
          <li key={layer.title}>
            {index > 0 ? (
              <div aria-hidden="true" className="ml-8 h-6 w-px bg-accent/50" />
            ) : null}
            <Card className="grid gap-4 p-5 sm:grid-cols-[0.36fr_0.64fr] sm:items-center">
              <p className="text-base font-medium text-white">{layer.title}</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base text-slate-300">
                {layer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ol>
      <figcaption className="text-sm leading-6 text-slate-400">
        A simplified view of how a request travels through Haven.
      </figcaption>
    </figure>
  );
}

export function HavenCaseStudy() {
  const { overview, design, engineering, progress, roadmap } = haven;

  return (
    <Container>
      <article>
        <Hero />

        <Chapter id="overview" title="Overview">
          <p className="font-display text-2xl leading-snug text-accent-bright sm:text-3xl">
            “{overview.question}”
          </p>
          <Prose paragraphs={overview.paragraphs} />
          <TitledItems items={overview.ecosystem} className="grid gap-8 md:grid-cols-3" />
        </Chapter>

        <Chapter id="experience" title="The experience">
          <Prose paragraphs={[haven.experienceIntro]} />
          {haven.journeys.map((journey) => (
            <div key={journey.title} className="space-y-4">
              <h3 className="font-display text-2xl text-white">{journey.title}</h3>
              <Prose paragraphs={journey.paragraphs} />
              {journey.points ? (
                <BulletList items={journey.points} className="sm:columns-2 sm:gap-10" />
              ) : null}
            </div>
          ))}
        </Chapter>

        <Chapter id="design" title="Design approach">
          <Prose paragraphs={[design.intro]} />
          <TitledItems items={design.principles} className="max-w-[68ch] space-y-8" />
        </Chapter>

        <Chapter id="engineering" title="Engineering">
          <Prose paragraphs={[engineering.intro]} />
          <Architecture />
          <TitledItems items={engineering.concerns} className="grid gap-8 md:grid-cols-2" />
          <Prose paragraphs={[engineering.validation]} />
          <div className="space-y-6">
            <h3 className="font-display text-2xl text-white">Technology</h3>
            <dl className="space-y-5">
              {engineering.stack.map((group) => (
                <div key={group.title} className="grid gap-3 sm:grid-cols-[0.28fr_0.72fr]">
                  <dt className="text-base text-slate-400 sm:pt-1.5">{group.title}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Pill key={item}>{item}</Pill>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Chapter>

        <Chapter id="progress" title="Progress report">
          <Prose paragraphs={[progress.intro]} />
          <div className="space-y-5">
            {progress.groups.map((group) => (
              <Card key={group.title} className="grid gap-6 p-6 md:grid-cols-2 md:gap-10">
                <div className="space-y-3">
                  <h3 className="font-display text-xl text-white">{group.title}</h3>
                  <p className="text-base leading-7 text-slate-300">{group.body}</p>
                </div>
                <BulletList items={group.items} />
              </Card>
            ))}
          </div>
          <TitledItems items={progress.notes} className="grid gap-8 md:grid-cols-2" />
        </Chapter>

        <Chapter id="roadmap" title="Roadmap">
          <Prose paragraphs={[roadmap.intro]} />
          {roadmap.phases.map((phase) => (
            <div key={phase.title} className="space-y-4">
              <h3 className="font-display text-2xl text-white">{phase.title}</h3>
              <BulletList items={phase.items} className="max-w-[68ch]" />
            </div>
          ))}
        </Chapter>

        <Chapter id="closing" title="Where it could go">
          <Prose paragraphs={[haven.closing]} />
          <div className="flex flex-wrap gap-4">
            <Button href="/#contact">Get in touch</Button>
            <Button href="/#projects" variant="secondary">
              All projects
            </Button>
          </div>
        </Chapter>
      </article>
    </Container>
  );
}
