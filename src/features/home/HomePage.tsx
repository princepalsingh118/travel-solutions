import { Suspense, lazy } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { CardSkeleton } from "@/components/ui/Loader";

// Lazy-loaded sections for code splitting
const RoutesSection = lazy(() =>
  import("@/components/sections/RoutesSection").then((m) => ({ default: m.RoutesSection }))
);
const FleetSection = lazy(() =>
  import("@/components/sections/FleetSection").then((m) => ({ default: m.FleetSection }))
);
const FeaturesSection = lazy(() =>
  import("@/components/sections/FeaturesSection").then((m) => ({
    default: m.FeaturesSection,
  }))
);
const TestimonialsSection = lazy(() =>
  import("@/components/sections/TestimonialsSection").then((m) => ({
    default: m.TestimonialsSection,
  }))
);
const GallerySection = lazy(() =>
  import("@/components/sections/GallerySection").then((m) => ({
    default: m.GallerySection,
  }))
);
const FAQSection = lazy(() =>
  import("@/components/sections/FAQSection").then((m) => ({ default: m.FAQSection }))
);

function RoutesSkeleton() {
  return (
    <div className="py-section-gap bg-surface-container-low">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <StatsSection />

      <Suspense fallback={<RoutesSkeleton />}>
        <RoutesSection />
      </Suspense>

      <Suspense fallback={<div className="py-section-gap bg-primary-container" />}>
        <FleetSection />
      </Suspense>

      <Suspense fallback={<div className="py-section-gap" />}>
        <FeaturesSection />
      </Suspense>

      <Suspense fallback={<div className="py-section-gap bg-surface-container-low" />}>
        <TestimonialsSection />
      </Suspense>

      <Suspense fallback={<div className="py-section-gap" />}>
        <GallerySection />
      </Suspense>

      <Suspense fallback={<div className="py-section-gap bg-surface-container-low" />}>
        <FAQSection />
      </Suspense>
    </main>
  );
}
