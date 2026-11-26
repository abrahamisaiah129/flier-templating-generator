import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "icon";
  size?: "sm" | "md" | "lg" | "icon";
  fullWidth?: boolean;
}

export function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-orange-500 text-white shadow-md shadow-orange-500/20 hover:bg-orange-600",
    secondary: "bg-[#1B494E] text-white hover:bg-[#14383C]",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100",
    icon: "bg-transparent text-slate-200/90 hover:bg-white/10 hover:text-white",
  };

  const sizes = {
    sm: "h-9 px-3 text-xs",
    md: "h-11 px-4 text-sm",
    lg: "h-12 px-6 text-sm",
    icon: "h-10 w-10",
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-xl font-bold transition-colors disabled:pointer-events-none disabled:opacity-50 ${
        variants[variant]
      } ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
