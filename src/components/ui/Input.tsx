import { cn } from "@/utils";
import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

// ─── Input ─────────────────────────────────────────────────────────────────
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  wrapperClassName?: string;
}

export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  wrapperClassName,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s/g, "-");

  return (
    <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-label-sm font-label-sm text-on-surface-variant"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            "w-full py-3 border border-outline-variant rounded bg-surface outline-none transition-all",
            "focus:ring-2 focus:ring-primary-container focus:border-primary-container",
            "placeholder:text-outline text-on-surface text-body-md",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            leftIcon ? "pl-10 pr-4" : "px-4",
            rightIcon ? "pr-10" : "",
            error && "border-error focus:ring-error",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
            {rightIcon}
          </span>
        )}
      </div>
      {error && (
        <p
          id={`${inputId}-error`}
          className="text-label-sm font-label-sm text-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Select ────────────────────────────────────────────────────────────────
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  wrapperClassName?: string;
}

export function Select({
  label,
  error,
  options,
  wrapperClassName,
  className,
  id,
  ...props
}: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s/g, "-");

  return (
    <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
      {label && (
        <label
          htmlFor={selectId}
          className="block text-label-sm font-label-sm text-on-surface-variant"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          "w-full px-4 py-3 border border-outline-variant rounded bg-surface outline-none transition-all",
          "focus:ring-2 focus:ring-primary-container focus:border-primary-container",
          "text-on-surface text-body-md",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error && "border-error focus:ring-error",
          className
        )}
        aria-invalid={!!error}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-label-sm font-label-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
