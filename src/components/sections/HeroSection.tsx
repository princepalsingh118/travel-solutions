"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingFormSchema, type BookingFormValues } from "@/lib/validations";
import { TRUST_TAGS } from "@/constants";
import { getTodayDate } from "@/utils";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";

const JOURNEY_OPTIONS = [
  { value: "One Way", label: "One Way" },
  { value: "Round Trip", label: "Round Trip" },
];

export function HeroSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      from: "",
      to: "",
      journeyType: "One Way",
      date: "",
    },
  });

  const onSubmit = async (data: BookingFormValues) => {
    // Future: dispatch to Redux or call API
    console.log("Booking form submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // simulate API
    alert(`Quote requested: ${data.from} → ${data.to}`);
  };

  return (
    <section
      className="hero-gradient relative min-h-[600px] flex items-center pt-20 pb-20"
      aria-label="Hero - Book your taxi"
    >
      <div className="max-w-container-max mx-auto px-gutter w-full">
        {/* Hero Text */}
        <div className="max-w-2xl">
          <span className="bg-secondary-container/20 text-secondary-container font-bold px-3 py-1 rounded text-label-sm font-label-sm uppercase tracking-wider mb-4 inline-block">
            Safe • Reliable • Comfortable
          </span>

          <h1 className="text-on-primary font-headline-xl text-headline-xl mb-4 leading-tight">
            Delhi to Uttarakhand{" "}
            <span className="text-secondary-container block">Taxi Service</span>
          </h1>

          <p className="text-on-primary/80 font-body-lg text-body-lg mb-8">
            One Way &amp; Round Trip Cab Booking. Reliable Innova, Sedan, SUV &amp;
            Tempo Traveller services for your next mountain adventure.
          </p>

          {/* Trust Tags */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
            aria-label="Service highlights"
          >
            {TRUST_TAGS.map((tag) => (
              <div key={tag.label} className="flex items-center gap-2 text-on-primary">
                <span
                  className="material-symbols-outlined text-secondary-container"
                  aria-hidden="true"
                >
                  {tag.icon}
                </span>
                <span className="text-label-sm font-label-sm">{tag.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Engine */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-soft -mb-32 relative z-10 border border-outline-variant/20">
          <form
            onSubmit={handleSubmit(onSubmit)}
            aria-label="Book a taxi"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              {/* From */}
              <div className="md:col-span-3">
                <Input
                  label="From"
                  placeholder="Delhi (NCR)"
                  leftIcon={
                    <span className="material-symbols-outlined text-base">location_on</span>
                  }
                  error={errors.from?.message}
                  {...register("from")}
                />
              </div>

              {/* To */}
              <div className="md:col-span-3">
                <Input
                  label="To"
                  placeholder="Dehradun"
                  leftIcon={
                    <span className="material-symbols-outlined text-base">distance</span>
                  }
                  error={errors.to?.message}
                  {...register("to")}
                />
              </div>

              {/* Journey Type */}
              <div className="md:col-span-2">
                <Select
                  label="Journey Type"
                  options={JOURNEY_OPTIONS}
                  error={errors.journeyType?.message}
                  {...register("journeyType")}
                />
              </div>

              {/* Date */}
              <div className="md:col-span-2">
                <Input
                  label="Date"
                  type="date"
                  min={getTodayDate()}
                  error={errors.date?.message}
                  {...register("date")}
                />
              </div>

              {/* Submit */}
              <div className="md:col-span-2">
                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  fullWidth
                  isLoading={isSubmitting}
                  rightIcon={
                    <span className="material-symbols-outlined">arrow_forward</span>
                  }
                >
                  Get Instant Quote
                </Button>
              </div>
            </div>
          </form>

          <p className="text-label-sm font-label-sm text-on-surface-variant mt-4 text-center">
            It only takes 2 mins • No registration required
          </p>
        </div>
      </div>
    </section>
  );
}
