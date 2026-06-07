import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HomePage } from "@/features/home/HomePage";

export default function Page() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] bg-secondary-container text-on-secondary-fixed px-4 py-2 rounded font-bold"
      >
        Skip to main content
      </a>
      <Navbar />
      <HomePage />
      <Footer />
    </>
  );
}
