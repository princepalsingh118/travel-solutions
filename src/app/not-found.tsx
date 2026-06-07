import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-gutter bg-background text-center">
      <span
        className="material-symbols-outlined text-secondary text-6xl"
        aria-hidden="true"
      >
        explore_off
      </span>
      <div className="space-y-2">
        <h1 className="font-headline-xl text-headline-xl text-on-surface">404</h1>
        <p className="font-headline-sm text-headline-sm text-on-surface">
          Page not found
        </p>
        <p className="text-on-surface-variant text-body-md font-body-md max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Link href="/">
        <Button variant="secondary" size="lg">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
