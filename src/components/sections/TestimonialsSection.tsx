import { TESTIMONIALS } from "@/constants";
import { Section, Container, SectionHeader } from "@/components/ui/Layout";
import type { Testimonial } from "@/types";

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex text-secondary-container mb-4"
      aria-label={`Rating: ${rating} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: rating }).map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          star
        </span>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="bg-surface-container-lowest p-8 rounded-xl shadow-soft">
      <div className="flex items-center gap-4 mb-6">
        <div
          className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center text-on-primary font-bold flex-shrink-0"
          aria-hidden="true"
        >
          {testimonial.initials}
        </div>
        <div>
          <div className="font-bold text-on-surface">{testimonial.name}</div>
          <div className="text-label-sm font-label-sm text-on-surface-variant">
            {testimonial.location}
          </div>
        </div>
      </div>
      <StarRating rating={testimonial.rating} />
      <blockquote>
        <p className="text-on-surface-variant italic">&ldquo;{testimonial.review}&rdquo;</p>
      </blockquote>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <Section
      id="reviews"
      className="py-section-gap bg-surface-container-low"
    >
      <Container>
        <SectionHeader
          eyebrow="Why Choose Travel Solutions?"
          title="Trusted by Thousands of Happy Customers"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
