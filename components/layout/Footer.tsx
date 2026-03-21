import { siteConfig } from "@/data/site";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col gap-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="font-display text-base text-white">{siteConfig.name}</p>
          <p>Built with Next.js, Tailwind, and intention.</p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {siteConfig.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <span>{year}</span>
        </div>
      </Container>
    </footer>
  );
}
