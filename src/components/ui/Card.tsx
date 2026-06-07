import { cn } from "@/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  as?: React.ElementType;
}

export function Card({ children, className, hover = false, as: Tag = "div" }: CardProps) {
  return (
    <Tag
      className={cn(
        "bg-surface-container-lowest rounded-xl overflow-hidden shadow-soft border border-outline-variant/20",
        hover && "cursor-pointer hover:-translate-y-1 transition-transform duration-200",
        className
      )}
    >
      {children}
    </Tag>
  );
}

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function CardBody({ children, className }: CardBodyProps) {
  return <div className={cn("p-4", className)}>{children}</div>;
}
