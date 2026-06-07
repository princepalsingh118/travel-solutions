import { STATS } from "@/constants";
import { Container } from "@/components/ui/Layout";

export function StatsSection() {
  return (
    <section aria-label="Our achievements" className="pt-40 pb-section-gap">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
          {STATS.map((stat) => (
            <div key={stat.id} className="space-y-2">
              <span
                className="material-symbols-outlined text-secondary text-4xl"
                aria-hidden="true"
              >
                {stat.icon}
              </span>
              <div className="font-headline-lg text-headline-lg text-on-surface">
                {stat.value}
              </div>
              <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
