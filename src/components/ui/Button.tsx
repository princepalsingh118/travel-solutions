import { cn } from "@/utils";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-on-primary hover:bg-primary-container/90 border-transparent",
  secondary:
    "bg-secondary-container text-on-secondary-fixed hover:bg-secondary-container/90 border-transparent",
  outline:
    "bg-transparent border-2 border-primary-container text-primary-container hover:bg-primary-container hover:text-on-primary",
  ghost:
    "bg-transparent border-transparent text-primary hover:bg-surface-container",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-label-sm font-label-sm",
  md: "px-6 py-2.5 text-label-lg font-label-lg",
  lg: "px-8 py-3 text-label-lg font-label-lg",
};

export function Button({
  variant = "secondary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded font-bold transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary-container",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-label="Loading"
        />
      ) : (
        leftIcon
      )}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
}
