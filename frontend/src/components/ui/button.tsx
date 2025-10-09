"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#6a4bff] via-[#5665ff] to-[#38c0ff] text-white shadow-[0_12px_30px_rgba(86,101,255,0.35)] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7e74ff]",
  secondary:
    "bg-transparent border border-white/20 text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/40",
  ghost:
    "bg-white/10 text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/40",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", icon, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-[-0.01em] transition-all focus:outline-none",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {icon && <span className="text-base leading-none">{icon}</span>}
        <span>{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
