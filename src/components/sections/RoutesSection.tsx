import Image from "next/image";
import { POPULAR_ROUTES } from "@/constants";
import { Section, Container, SectionHeader } from "@/components/ui/Layout";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/utils";
import type { Route } from "@/types";

function RouteCard({ route }: { route: Route }) {
  return (
    <Card hover className="group">
      <div className="h-40 overflow-hidden relative">
        <Image
          src={route.image}
          alt={route.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <CardBody>
        <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
          {route.from} to {route.to}
        </h3>
        <div className="flex justify-between items-center mb-4">
          <span className="text-label-sm font-label-sm text-on-surface-variant">
            {route.journeyType}
          </span>
          <span className="text-secondary font-bold">
            From {formatCurrency(route.price)}
          </span>
        </div>
        <Button
          variant="outline"
          fullWidth
          aria-label={`Book taxi from ${route.from} to ${route.to}`}
        >
          Book Now
        </Button>
      </CardBody>
    </Card>
  );
}

export function RoutesSection() {
  return (
    <Section
      id="routes"
      className="py-section-gap bg-surface-container-low"
    >
      <Container>
        <SectionHeader
          eyebrow="Why Choose Travel Solutions?"
          title="Most Booked Taxi Routes"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {POPULAR_ROUTES.map((route) => (
            <RouteCard key={route.id} route={route} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
