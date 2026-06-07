import Image from "next/image";
import { FLEET_VEHICLES } from "@/constants";
import { Section, Container, SectionHeader } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils";
import type { FleetVehicle } from "@/types";

function VehicleCard({ vehicle }: { vehicle: FleetVehicle }) {
  return (
    <article
      className={cn(
        "bg-white/5 border border-white/10 p-6 rounded-xl text-center group hover:bg-white/10 transition-all",
        vehicle.featured && "border-secondary-container/50 ring-1 ring-secondary-container/30"
      )}
    >
      <div className="relative h-24 w-full mb-4">
        <Image
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fill
          sizes="(max-width: 768px) 80vw, 20vw"
          className="object-contain filter brightness-110"
          loading="lazy"
        />
      </div>

      <h3 className="font-headline-sm text-headline-sm text-on-primary mb-1">
        {vehicle.name}
      </h3>

      <p className="text-label-sm font-label-sm text-on-primary/60 mb-4">
        {vehicle.seats} | {vehicle.acType}
      </p>

      <p className="text-secondary-container font-bold mb-4">
        From ₹{vehicle.pricePerKm}/km
      </p>

      <Button
        variant="secondary"
        size="sm"
        fullWidth
        className="hover:scale-105 transition-transform"
        aria-label={`Book ${vehicle.name} - ${vehicle.seats}`}
      >
        Book {vehicle.name.split(" ")[0]}
      </Button>
    </article>
  );
}

export function FleetSection() {
  return (
    <Section id="fleet" className="py-section-gap bg-primary-container">
      <Container>
        <SectionHeader
          eyebrow="Choose Your Ride"
          title="Our Premium Fleet"
          className="text-on-primary [&_span]:text-secondary-container [&_h2]:text-on-primary"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {FLEET_VEHICLES.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
