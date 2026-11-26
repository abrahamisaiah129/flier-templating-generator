import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "outlined" | "dashed";
}

export function Card({
  children,
  className = "",
  variant = "default",
  ...props
}: CardProps) {
  const variants = {
    default: "border border-slate-200 bg-white",
    outlined: "border border-slate-200 bg-white",
    dashed: "border border-dashed border-slate-300 bg-white",
  };

  return (
    <div
      className={`rounded-2xl ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
