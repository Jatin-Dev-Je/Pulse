"use client";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/Logo";

export function LandingHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 md:px-10">
      <Logo />
      <nav className="flex items-center gap-3">
        <Button
          variant="secondary"
          className="hidden text-sm font-medium tracking-tight text-white/90 transition hover:text-white sm:inline-flex"
        >
          Continue as Guest
        </Button>
        <Button className="text-sm font-semibold">Get Started</Button>
      </nav>
    </header>
  );
}
