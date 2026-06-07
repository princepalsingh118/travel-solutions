import { FEATURES } from "@/constants";
import { Section, Container, SectionHeader } from "@/components/ui/Layout";
import type { Feature } from "@/types";

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="text-center p-6 hover:bg-surface-container transition-colors rounded-xl">
      <span
        className="material-symbols-outlined text-secondary text-5xl mb-4 block"
        aria-hidden="true"
      >
        {feature.icon}
      </span>
      <h3 className="font-headline-sm text-headline-sm mb-2 text-on-surface">
        {feature.title}
      </h3>
      <p className="text-on-surface-variant text-body-sm font-body-sm">
        {feature.description}
      </p>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <Section id="about" className="py-section-gap">
      <Container>
        <SectionHeader
          eyebrow="Why Choose Travel Solutions?"
          title="Your Safety & Comfort Is Our Priority"
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
