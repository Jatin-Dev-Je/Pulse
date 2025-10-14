"use client";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/Logo";
import { useRouter } from "next/navigation";

export function LandingHeader() {
  const router = useRouter();
  
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 md:px-10">
      <Logo />
      <nav className="flex items-center gap-3">
        <Button
          variant="secondary"
          className="hidden text-sm font-medium tracking-tight text-white/90 transition hover:text-white sm:inline-flex"
          onClick={() => router.push('/signup')}
        >
          Sign Up
        </Button>
        <Button 
          className="text-sm font-semibold"
          onClick={() => router.push('/login')}
        >
          Get Started
        </Button>
      </nav>
    </header>
  );
}
