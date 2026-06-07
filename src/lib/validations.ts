import { z } from "zod";

// ─── Booking Form Schema ───────────────────────────────────────────────────────
export const bookingFormSchema = z.object({
  from: z
    .string()
    .min(2, "Pick-up location must be at least 2 characters")
    .max(100, "Location too long"),
  to: z
    .string()
    .min(2, "Drop location must be at least 2 characters")
    .max(100, "Location too long"),
  journeyType: z.enum(["One Way", "Round Trip"] as const, {
    error: "Please select journey type",
  }),
  date: z
    .string()
    .min(1, "Please select a travel date")
    .refine(
      (val) => new Date(val) >= new Date(new Date().setHours(0, 0, 0, 0)),
      { message: "Travel date cannot be in the past" }
    ),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

// ─── Contact Form Schema ──────────────────────────────────────────────────────
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
