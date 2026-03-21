import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { contactLinks } from "@/data/site";

export function Contact() {
  return (
    <Section id="contact" className="pt-14">
      <Container>
        <Reveal>
          <Card variant="glass" className="relative overflow-hidden p-8 sm:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(94,231,210,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(125,243,223,0.14),transparent_28%)]" />
            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
              <div className="space-y-6">
                <Badge variant="accent">Contact</Badge>
                <div className="space-y-5">
                  <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
                    Let’s build something real.
                  </h2>
                  <p className="max-w-2xl text-lg leading-8 text-slate-300">
                    I’m open to software engineering roles, product collaborations, and startup
                    opportunities.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                {contactLinks.map((link) => (
                  <Button
                    key={link.label}
                    href={link.href}
                    variant={link.variant}
                    download={Boolean("download" in link && link.download)}
                    className="min-w-[140px] justify-center"
                  >
                    {link.label}
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
