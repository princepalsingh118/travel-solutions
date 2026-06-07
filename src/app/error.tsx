"use client";

import { Button } from "@/components/ui/Button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-gutter bg-background text-center">
      <span
        className="material-symbols-outlined text-error text-6xl"
        aria-hidden="true"
      >
        error
      </span>
      <div className="space-y-2">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          Something went wrong
        </h1>
        <p className="text-on-surface-variant text-body-md font-body-md max-w-md">
          {error.message || "An unexpected error occurred. Please try again."}
        </p>
      </div>
      <Button
        variant="secondary"
        onClick={reset}
        aria-label="Try loading the page again"
      >
        Try again
      </Button>
    </div>
  );
}
