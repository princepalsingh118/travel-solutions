import { cn } from "@/utils";

// ─── Skeleton ─────────────────────────────────────────────────────────────────
interface SkeletonProps {
  className?: string;
  animate?: boolean;
}

export function Skeleton({ className, animate = true }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading..."
      className={cn(
        "rounded bg-surface-container",
        animate && "skeleton",
        className
      )}
    />
  );
}

// ─── Card Skeleton ────────────────────────────────────────────────────────────
export function CardSkeleton() {
  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/20">
      <Skeleton className="h-40 w-full rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <div className="flex justify-between">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-1/4" />
        </div>
        <Skeleton className="h-9 w-full mt-2" />
      </div>
    </div>
  );
}

// ─── Loader (spinner) ─────────────────────────────────────────────────────────
interface LoaderProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const loaderSizes = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-4",
};

export function Loader({ size = "md", className }: LoaderProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "animate-spin rounded-full border-secondary-container border-t-transparent",
        loaderSizes[size],
        className
      )}
    />
  );
}

// ─── Full Page Loader ─────────────────────────────────────────────────────────
export function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Loader size="lg" />
        <p className="text-body-md font-body-md text-on-surface-variant">Loading...</p>
      </div>
    </div>
  );
}
