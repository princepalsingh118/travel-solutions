"use client";

import { useState } from "react";
import { FAQS } from "@/constants";
import { Section, Container, SectionHeader } from "@/components/ui/Layout";
import { cn } from "@/utils";
import type { FAQ } from "@/types";

function FAQItem({ faq }: { faq: FAQ }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `faq-panel-${faq.id}`;
  const buttonId = `faq-btn-${faq.id}`;

  return (
    <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/20 overflow-hidden">
      <button
        id={buttonId}
        className="w-full flex justify-between items-center font-bold text-left p-4 text-on-surface hover:bg-surface-container transition-colors"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span>{faq.question}</span>
        <span
          className={cn(
            "material-symbols-outlined flex-shrink-0 ml-4 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="px-4 pb-4 text-body-sm font-body-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/20 pt-3"
        >
          {faq.answer}
        </div>
      )}
    </div>
  );
}

export function FAQSection() {
  return (
    <Section className="py-section-gap bg-surface-container-low">
      <Container>
        <div className="max-w-2xl mx-auto">
          <SectionHeader
            eyebrow="Have Questions?"
            title="We&apos;re here to help you"
          />
          <div className="space-y-4" role="list" aria-label="Frequently asked questions">
            {FAQS.map((faq) => (
              <div key={faq.id} role="listitem">
                <FAQItem faq={faq} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
