"use client";

import { SignupForm } from "@/components/auth/SignupForm";
import { AuthProvider } from "@/context/AuthProvider";

export function SignupFormWithAuth() {
  return (
    <AuthProvider>
      <SignupForm />
    </AuthProvider>
  );
}