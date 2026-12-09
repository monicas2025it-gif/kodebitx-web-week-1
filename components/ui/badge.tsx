import type { HTMLAttributes } from "react";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "lime" | "purple" | "neutral" | "dark";
  dot?: boolean;
}

export function Badge({
  children,
  className = "",
  dot = false,
  tone = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span className={`badge badge--${tone} ${className}`.trim()} {...props}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
