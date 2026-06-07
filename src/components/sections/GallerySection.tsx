import Image from "next/image";
import { GALLERY_IMAGES } from "@/constants";
import { Section, Container, SectionHeader } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";

export function GallerySection() {
  return (
    <Section className="py-section-gap">
      <Container>
        <SectionHeader
          eyebrow="Our Happy Journeys"
          title="Glimpses from Our Happy Journeys"
        />

        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          role="list"
          aria-label="Travel photo gallery"
        >
          {GALLERY_IMAGES.map((image) => (
            <div
              key={image.id}
              className="aspect-square rounded-lg overflow-hidden relative"
              role="listitem"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button
            variant="outline"
            size="lg"
            leftIcon={
              <span className="material-symbols-outlined">photo_camera</span>
            }
            aria-label="Follow Travel Solutions on Instagram"
          >
            Follow Us on Instagram
          </Button>
        </div>
      </Container>
    </Section>
  );
}
