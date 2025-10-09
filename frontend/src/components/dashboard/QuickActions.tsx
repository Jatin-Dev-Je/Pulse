"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}

export function QuickAction({ icon, label, onClick, variant = "secondary" }: QuickActionProps) {
  const baseClasses = "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-[1.02]";
  const variantClasses = variant === "primary" 
    ? "bg-blue-500 hover:bg-blue-600 text-white"
    : "bg-[#2D2D47]/50 hover:bg-[#2D2D47]/70 text-gray-300 border border-white/5";

  return (
    <Button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses}`}
    >
      {icon}
      <span>{label}</span>
    </Button>
  );
}

export function QuickActions() {
  const actions = [
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      label: "Upload new PDF",
      variant: "primary" as const,
      onClick: () => console.log("Upload PDF"),
    },
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      label: "Continue reading",
      onClick: () => console.log("Continue reading"),
    },
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      label: "Generate quiz",
      onClick: () => console.log("Generate quiz"),
    },
  ];

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
      <div className="flex flex-wrap gap-2">
        {actions.map((action, index) => (
          <QuickAction
            key={index}
            icon={action.icon}
            label={action.label}
            variant={action.variant}
            onClick={action.onClick}
          />
        ))}
      </div>
    </div>
  );
}