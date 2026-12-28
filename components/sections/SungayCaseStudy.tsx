import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { sungayCaseStudy as sungay, type Challenge, type Screenshot } from "@/data/sungay";

// Missing content is marked in development and on Vercel previews, and left out of the live site.
const showDrafts = process.env.VERCEL_ENV !== "production";

function Chapter({
  id,
  title,
  tag,
  children
}: Readonly<{ id: string; title: string; tag?: "Built" | "Planned" | "For engineers"; children: React.ReactNode }>) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-28 gap-8 border-t border-white/10 py-14 sm:py-16 lg:grid-cols-[0.3fr_0.7fr] lg:gap-12 lg:py-20"
    >
      <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
        <h2
          id={`${id}-title`}
          className="font-display text-3xl leading-tight text-white sm:text-4xl"
        >
          {title}
        </h2>
        {tag ? <Badge variant={tag === "Built" ? "success" : "neutral"}>{tag}</Badge> : null}
      </div>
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

function BulletList({ items }: Readonly<{ items: string[] }>) {
  return (
    <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-base leading-7 text-slate-300 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function DraftNote({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <p className="max-w-[68ch] rounded-2xl border border-dashed border-amber-300/50 px-4 py-3 text-sm leading-6 text-amber-200">
      Draft: {children}
    </p>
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
        <div className="space-y-3">
          <h1 className="font-display text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
            {sungay.title}
          </h1>
          <p className="text-base text-slate-400">{sungay.tagline}</p>
        </div>
        <p className="font-display text-2xl leading-snug text-slate-100 sm:text-3xl">
          {sungay.description}
        </p>
        <p className="section-copy max-w-[68ch]">{sungay.summary}</p>
        {sungay.playStoreHref ? (
          <Button href={sungay.playStoreHref}>View on Google Play</Button>
        ) : showDrafts ? (
          <DraftNote>the Google Play link goes here.</DraftNote>
        ) : null}
      </div>

      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {sungay.facts.map((fact) => (
          <div key={fact.label} className="space-y-2">
            <dt className="text-sm text-slate-400">{fact.label}</dt>
            <dd className="text-base leading-7 text-white">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

function StepsDiagram() {
  const { steps } = sungay.idea;

  return (
    <figure className="space-y-5">
      <ol>
        {steps.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 sm:gap-x-5">
            <div className="flex flex-col items-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-display text-base text-accent-bright">
                {index + 1}
              </span>
              {step.unlock ? <span aria-hidden="true" className="w-px flex-1 bg-accent/40" /> : null}
            </div>
            <div className={step.unlock ? "pb-6" : ""}>
              <div className="flex min-h-10 flex-wrap items-center gap-x-4 gap-y-1">
                <h3 className="font-display text-xl text-white sm:w-28">{step.title}</h3>
                <p className="text-base leading-7 text-slate-300">{step.body}</p>
              </div>
              {step.unlock ? (
                <p className="mt-3 inline-flex rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-sm text-accent-bright">
                  <span className="sr-only">To unlock the next step: </span>
                  {step.unlock}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="text-sm leading-6 text-slate-400">
        The five steps. Each label between steps is what unlocks the next one.
      </figcaption>
    </figure>
  );
}

function ScreenshotSlot({ shot }: Readonly<{ shot: Screenshot }>) {
  return (
    <figure className="w-40 space-y-3">
      <div
        className={`relative aspect-[9/19.5] overflow-hidden rounded-2xl border ${
          shot.src ? "border-white/10" : "border-dashed border-amber-300/50"
        }`}
      >
        {shot.src ? (
          <Image src={shot.src} alt={shot.alt} fill sizes="160px" className="object-cover object-top" />
        ) : (
          <p className="flex h-full items-center justify-center p-4 text-center text-sm text-amber-200">
            Draft: screenshot
          </p>
        )}
      </div>
      <figcaption className="text-sm text-slate-400">{shot.label}</figcaption>
    </figure>
  );
}

function Journey() {
  return (
    <div className="space-y-12">
      {sungay.journey.map((stage) => {
        const shots = (stage.screenshots ?? []).filter((shot) => shot.src || showDrafts);

        return (
          <div key={stage.title} className="flex flex-col gap-6 md:flex-row md:justify-between md:gap-10">
            <div className="max-w-[60ch] space-y-3">
              <h3 className="font-display text-2xl text-white">{stage.title}</h3>
              <p className="text-base leading-7 text-slate-300">{stage.body}</p>
            </div>
            {shots.length > 0 ? (
              <div className="flex shrink-0 gap-4">
                {shots.map((shot) => (
                  <ScreenshotSlot key={shot.label} shot={shot} />
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function Connector({ label }: Readonly<{ label?: string }>) {
  return (
    <div className="flex h-12 items-center justify-center gap-3 text-accent-bright">
      <span aria-hidden="true">↓</span>
      {label ? <span className="text-sm">{label}</span> : null}
    </div>
  );
}

function DiagramNode({ title, body }: Readonly<{ title: string; body: string }>) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
      <p className="text-base font-medium text-white">{title}</p>
      <p className="text-sm leading-6 text-slate-400">{body}</p>
    </div>
  );
}

function ArchitectureDiagram() {
  const { clients, gate, functions, data, services } = sungay.architecture;

  return (
    <figure className="space-y-5">
      <div>
        <div className="grid gap-3 sm:grid-cols-2">
          {clients.map((client) => (
            <DiagramNode key={client.title} {...client} />
          ))}
        </div>

        <Connector label={gate} />

        <div className="space-y-4 rounded-2xl border border-accent/30 p-4 sm:p-5">
          <p className="text-sm text-slate-400">Firebase</p>
          <div className="rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3">
            <p className="text-base font-medium text-white">{functions.title}</p>
            <p className="text-sm leading-6 text-slate-300">{functions.body}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {data.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Connector label="Outside services" />

        <div className="grid gap-3 sm:grid-cols-3">
          {services.map((service) => (
            <DiagramNode key={service.title} {...service} />
          ))}
        </div>
      </div>
      <figcaption className="text-sm leading-6 text-slate-400">
        A simplified view of the main parts of Sungay.
      </figcaption>
    </figure>
  );
}

function ChallengeItem({ challenge }: Readonly<{ challenge: Challenge }>) {
  const rows = [
    { label: "Problem", body: challenge.problem },
    { label: "Decision", body: challenge.decision },
    { label: "Result", body: challenge.result }
  ];

  return (
    <div className="space-y-4">
      <h3 className="font-display text-2xl text-white">{challenge.title}</h3>
      <dl className="max-w-[72ch] space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4">
            <dt className="text-base leading-7 text-accent">{row.label}</dt>
            <dd className="text-base leading-7 text-slate-300">{row.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TechnicalDetail() {
  const { technical } = sungay;

  return (
    <details className="group rounded-2xl border border-white/10 bg-white/[0.03]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-display text-xl text-white transition-colors duration-300 hover:text-accent sm:p-6 [&::-webkit-details-marker]:hidden">
        {technical.title}
        <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="space-y-10 px-5 pb-6 sm:px-6">
        {technical.notes.map((note) => (
          <div key={note.title} className="max-w-[68ch] space-y-2">
            <h3 className="font-display text-xl text-white">{note.title}</h3>
            <p className="text-base leading-7 text-slate-300">{note.body}</p>
          </div>
        ))}
        <dl className="space-y-4">
          {technical.stack.map((row) => (
            <div key={row.title} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="text-base leading-7 text-slate-400">{row.title}</dt>
              <dd className="max-w-[60ch] text-base leading-7 text-slate-300">{row.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}

export function SungayCaseStudy() {
  const { idea, architecture, status, roadmap, learnings } = sungay;

  return (
    <Container>
      <article>
        <Hero />

        <Chapter id="idea" title="The problem and the idea">
          <Prose paragraphs={idea.paragraphs} />
          <StepsDiagram />
        </Chapter>

        <Chapter id="role" title="My role">
          <Prose paragraphs={sungay.role} />
        </Chapter>

        <Chapter id="journey" title="What it’s like to use" tag="Built">
          <Journey />
        </Chapter>

        <Chapter id="architecture" title="Architecture" tag="For engineers">
          <Prose paragraphs={[architecture.intro]} />
          <ArchitectureDiagram />
        </Chapter>

        <Chapter id="challenges" title="Engineering challenges" tag="For engineers">
          {sungay.challenges.map((challenge) => (
            <ChallengeItem key={challenge.title} challenge={challenge} />
          ))}
          <TechnicalDetail />
        </Chapter>

        <Chapter id="timeline" title="Progress in 2026">
          <ol className="space-y-6 border-l border-white/10 pl-6">
            {sungay.timeline.map((entry) => (
              <li key={entry.period} className="relative space-y-1">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.8rem] top-2.5 h-2.5 w-2.5 rounded-full bg-accent"
                />
                <h3 className="font-display text-xl text-white">{entry.period}</h3>
                <p className="max-w-[68ch] text-base leading-7 text-slate-300">{entry.body}</p>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter id="status" title="Current status">
          <div className="grid gap-4 md:grid-cols-3">
            {status.platforms.map((platform) => (
              <Card key={platform.title} className="space-y-3 p-5">
                <h3 className="text-base text-slate-400">{platform.title}</h3>
                <p className="font-display text-xl text-white">{platform.state}</p>
                <p className="text-base leading-7 text-slate-300">{platform.body}</p>
              </Card>
            ))}
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-2xl text-white">In progress</h3>
            <BulletList items={status.inProgress} />
          </div>
        </Chapter>

        <Chapter id="roadmap" title="Roadmap" tag="Planned">
          {roadmap.phases.map((phase) => (
            <div key={phase.title} className="space-y-4">
              <h3 className="font-display text-2xl text-white">{phase.title}</h3>
              <BulletList items={phase.items} />
            </div>
          ))}
        </Chapter>

        {learnings.length > 0 || showDrafts ? (
          <Chapter id="learned" title="What I learned">
            {learnings.length > 0 ? (
              <Prose paragraphs={learnings} />
            ) : (
              <DraftNote>this section is waiting for Carlo’s own answers.</DraftNote>
            )}
          </Chapter>
        ) : null}

        <div className="flex flex-wrap gap-4 border-t border-white/10 py-14 sm:py-16">
          <Button href="/#contact">Get in touch</Button>
          <Button href="/#projects" variant="secondary">
            All projects
          </Button>
        </div>
      </article>
    </Container>
  );
}
