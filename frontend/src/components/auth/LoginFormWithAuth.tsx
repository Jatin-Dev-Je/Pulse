"use client";

import { LoginForm } from "@/components/auth/LoginForm";
import { AuthProvider } from "@/context/AuthProvider";

export function LoginFormWithAuth() {
  return (
    <AuthProvider>
      <LoginForm />
    </AuthProvider>
  );
}