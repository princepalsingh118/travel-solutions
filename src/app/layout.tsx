import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/providers/ReduxProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "JustTravels | Premium Taxi & Travel Services",
  description:
    "Book reliable Delhi to Uttarakhand taxi service. One Way & Round Trip cab booking. Innova, Sedan, SUV & Tempo Traveller services for your next mountain adventure.",
  keywords: [
    "Delhi to Uttarakhand taxi",
    "Innova Crysta cab",
    "Delhi to Dehradun cab",
    "Delhi to Rishikesh taxi",
    "Himalayan taxi service",
    "travel solutions",
  ],
  authors: [{ name: "Travel Solutions" }],
  openGraph: {
    title: "JustTravels | Premium Taxi & Travel Services",
    description:
      "Reliable Delhi to Uttarakhand Taxi Service. Comfortable journeys, every time.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body
        className={`${inter.variable} ${montserrat.variable} bg-background text-on-surface font-body-md selection:bg-secondary-container selection:text-on-secondary-container antialiased`}
      >
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
