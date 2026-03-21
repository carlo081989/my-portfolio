import { Container } from "@/components/layout/Container";
import { proofItems } from "@/data/site";

export function ProofStrip() {
  return (
    <section aria-label="Credibility highlights" className="pb-8">
      <Container>
        <div className="surface-card grid gap-3 px-4 py-4 sm:grid-cols-2 sm:px-5 lg:grid-cols-5">
          {proofItems.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm font-medium text-slate-200"
            >
              {item}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
