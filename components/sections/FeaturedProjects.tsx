"use client";

import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import { featuredProjects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { useState } from "react";

const statusVariantMap = {
  published: "success",
  development: "accent",
  experimental: "neutral"
} as const;

function MobileFallback() {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#06111a] p-4 shadow-soft">
      <div className="mx-auto max-w-[280px] rounded-[34px] border border-white/10 bg-black/40 p-4">
        <div className="mb-4 flex justify-center">
          <div className="h-1.5 w-20 rounded-full bg-white/10" />
        </div>
        <div className="space-y-4">
          <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-teal-400/20 to-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-white/15" />
              <div className="space-y-2">
                <div className="h-2.5 w-24 rounded-full bg-white/25" />
                <div className="h-2 w-16 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-4 space-y-2">
              <div className="h-2.5 w-20 rounded-full bg-white/15" />
              <div className="h-2 w-36 rounded-full bg-white/10" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="h-24 rounded-full bg-teal-300/18" />
              <div className="h-16 rounded-full bg-teal-300/12" />
              <div className="h-12 rounded-full bg-teal-300/8" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
              <div className="h-2.5 w-16 rounded-full bg-white/15" />
              <div className="mt-4 h-10 rounded-full bg-teal-300/18" />
            </div>
            <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
              <div className="h-2.5 w-16 rounded-full bg-white/15" />
              <div className="mt-4 h-10 w-10 rounded-full bg-teal-300/18" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConceptFallback() {
  return (
    <div className="grid gap-3">
      <div className="rounded-[24px] border border-white/10 bg-white/[0.05] p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="h-2.5 w-24 rounded-full bg-white/15" />
            <div className="h-3 w-40 rounded-full bg-white/10" />
          </div>
          <div className="rounded-full border border-white/10 bg-teal-300/12 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-teal-100">
            Venue mode
          </div>
        </div>
        <div className="mt-5 rounded-[20px] border border-white/10 bg-gradient-to-br from-sky-300/10 to-transparent p-4">
          <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[18px] border border-white/10 bg-black/20 p-4">
              <div className="h-2.5 w-20 rounded-full bg-white/15" />
              <div className="mt-4 space-y-3">
                <div className="h-10 rounded-2xl bg-white/8" />
                <div className="h-10 rounded-2xl bg-white/8" />
                <div className="h-16 rounded-2xl bg-teal-300/12" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="rounded-[18px] border border-white/10 bg-black/20 p-4">
                <div className="h-2.5 w-16 rounded-full bg-white/15" />
                <div className="mt-4 h-20 rounded-2xl bg-white/8" />
              </div>
              <div className="rounded-[18px] border border-white/10 bg-black/20 p-4">
                <div className="h-2.5 w-16 rounded-full bg-white/15" />
                <div className="mt-4 h-12 rounded-2xl bg-teal-300/12" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowFallback() {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.05] p-5">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="h-2.5 w-24 rounded-full bg-white/15" />
            <div className="h-3 w-44 rounded-full bg-white/10" />
          </div>
          <div className="rounded-full border border-white/10 bg-emerald-300/12 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-emerald-100">
            Agent flow
          </div>
        </div>

        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-3">
            {["Input", "Planner", "Executor"].map((node) => (
              <div key={node} className="rounded-[18px] border border-white/10 bg-black/20 p-4">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-500">{node}</div>
                <div className="mt-4 h-14 rounded-2xl bg-white/8" />
              </div>
            ))}
          </div>

          <div className="rounded-[18px] border border-dashed border-white/10 bg-black/20 p-4">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
              <div className="h-10 rounded-2xl bg-emerald-300/12" />
              <div className="hidden text-slate-500 sm:block">→</div>
              <div className="h-10 rounded-2xl bg-white/8" />
              <div className="hidden text-slate-500 sm:block">→</div>
              <div className="h-10 rounded-2xl bg-white/8" />
            </div>
          </div>

          <div className="rounded-[18px] border border-white/10 bg-black/20 p-4">
            <div className="h-2.5 w-24 rounded-full bg-white/15" />
            <div className="mt-4 space-y-3">
              <div className="h-3 rounded-full bg-white/10" />
              <div className="h-3 w-4/5 rounded-full bg-white/10" />
              <div className="h-3 w-3/5 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectPreview({ project }: Readonly<{ project: Project }>) {
  const PreviewFallback =
    project.previewMode === "mobile"
      ? MobileFallback
      : project.previewMode === "concept"
        ? ConceptFallback
        : WorkflowFallback;
  const [imageFailed, setImageFailed] = useState(false);
  const imageSrc = project.previewImage ?? `/images/projects/${project.slug}-illustration.jpg`;

  return (
    <div className="relative flex h-full w-full flex-col justify-between">
      <div className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Preview</p>

        <div className="mt-4">
          {!imageFailed ? (
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-black/25">
              <Image
                src={imageSrc}
                alt={project.previewAlt ?? `${project.title} preview`}
                width={1600}
                height={1200}
                className="h-auto w-full object-cover"
                sizes="(min-width: 1024px) 35vw, 100vw"
                onError={() => setImageFailed(true)}
              />
            </div>
          ) : (
            <PreviewFallback />
          )}
          <p className="mt-3 text-sm text-slate-400">Illustration, not a product screenshot.</p>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Build intent</p>
          <p className="mt-3 text-sm leading-6 text-slate-200">{project.visualLabel}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Delivery mode</p>
          <p className="mt-3 text-sm leading-6 text-slate-200">
            Product strategy, implementation, and release thinking working together.
          </p>
        </div>
      </div>
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <Section id="projects">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected products shaped from concept to system."
          description="Each project reflects end-to-end product work: problem framing, UX thinking, architecture, implementation, and practical constraints."
        />

        <StaggerGroup className="mt-12 grid gap-5">
          {featuredProjects.map((project) => (
            <StaggerItem key={project.title} hover>
              <Card className="group h-full overflow-hidden p-6 sm:p-7">
                <div className="grid gap-7 lg:grid-cols-[1.08fr_0.92fr]">
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.statusHref ? (
                        <a
                          href={project.statusHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex"
                        >
                          <Badge variant={statusVariantMap[project.statusTone]}>{project.status}</Badge>
                        </a>
                      ) : (
                        <Badge variant={statusVariantMap[project.statusTone]}>{project.status}</Badge>
                      )}
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Project focus</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display text-3xl text-white">{project.title}</h3>
                        <p className="mt-3 text-lg leading-8 text-slate-300">{project.tagline}</p>
                      </div>
                      <p className="text-base leading-7 text-slate-400">{project.summary}</p>
                      <p className="text-base leading-7 text-slate-300">{project.whatIDid}</p>
                    </div>

                    <div className="space-y-4">
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Tech stack</p>
                      <div className="flex flex-wrap gap-3">
                        {project.techStack.map((item) => (
                          <Pill key={item}>{item}</Pill>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Key features</p>
                      <ul className="grid gap-3 text-sm leading-7 text-slate-300 sm:grid-cols-2">
                        {project.keyFeatures.map((feature) => (
                          <li key={feature} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button href={project.ctaHref} variant="secondary">
                      View Details
                    </Button>
                  </div>

                  <div className="flex">
                    <div
                      className={cn(
                        "relative flex min-h-[280px] w-full overflow-hidden rounded-[28px] border border-white/10 bg-black/30 p-5",
                        "bg-gradient-to-br",
                        project.accentClassName
                      )}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent)]" />
                      <ProjectPreview project={project} />
                    </div>
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
