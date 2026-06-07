import { cn } from "@/utils";

// ─── Section Wrapper ──────────────────────────────────────────────────────────
interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
}

export function Section({ children, className, id, as: Tag = "section" }: SectionProps) {
  return (
    <Tag id={id} className={cn("py-section-gap", className)}>
      {children}
    </Tag>
  );
}

// ─── Container ────────────────────────────────────────────────────────────────
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("max-w-container-max mx-auto px-gutter w-full", className)}>
      {children}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      {eyebrow && (
        <span className="text-secondary font-bold uppercase tracking-widest text-label-sm font-label-sm">
          {eyebrow}
        </span>
      )}
      <h2 className="font-headline-lg text-headline-lg mt-2 text-on-surface">{title}</h2>
    </div>
  );
}

// ─── Grid ─────────────────────────────────────────────────────────────────────
interface GridProps {
  children: React.ReactNode;
  cols?: string;
  className?: string;
}

export function Grid({ children, cols = "grid-cols-1", className }: GridProps) {
  return (
    <div className={cn("grid gap-gutter", cols, className)}>{children}</div>
  );
}
