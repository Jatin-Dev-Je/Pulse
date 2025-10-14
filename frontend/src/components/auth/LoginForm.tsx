"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { PulseLogo } from "@/components/common/PulseLogo";
import { useAuth } from "@/hooks/useAuth";
import { GoogleLoginWrapper } from "@/components/auth/GoogleLoginWrapper";

interface LoginFormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export function LoginForm() {
  const searchParams = useSearchParams();
  const justRegistered = searchParams.get('registered') === 'success';
  
  const [formData, setFormData] = React.useState<LoginFormData>({
    email: "",
    password: "",
  });
  
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [success, setSuccess] = React.useState<string | null>(
    justRegistered ? "Account created successfully! Please log in." : null
  );
  const [isLoading, setIsLoading] = React.useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const { login } = useAuth();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});

    try {
      // Get the redirect destination from URL params
      const redirectTo = searchParams.get('from') || '/dashboard';
      
      console.log('Logging in, will redirect to:', redirectTo);
      
      // Call login API with redirect
      await login(
        {
          email: formData.email,
          password: formData.password
        },
        redirectTo
      );
      
    } catch (error: unknown) {
      // Handle API errors
      const apiError = error as { message?: string; errors?: Array<{ field: string; message: string }> };
      if (apiError.errors) {
        // Field-specific errors
        const newErrors: FormErrors = {};
        apiError.errors.forEach((err) => {
          newErrors[err.field as keyof FormErrors] = err.message;
        });
        setErrors(newErrors);
      } else {
        // General error
        setErrors({ general: apiError.message || "Invalid email or password. Please try again." });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="text-center space-y-6">
      {/* Logo */}
      <div className="flex justify-center mb-8 animate-fade-in-up">
        <PulseLogo size="lg" />
      </div>

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-semibold text-white mb-8 animate-fade-in-up delay-200">
        Welcome back to Pulse
      </h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in-up delay-300">
        {success && (
          <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm animate-fade-in">
            {success}
          </div>
        )}
        
        {errors.general && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
            {errors.general}
          </div>
        )}

        <FormField error={errors.email}>
          <Input
            name="email"
            type="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleInputChange}
            error={!!errors.email}
            disabled={isLoading}
            autoComplete="email"
          />
        </FormField>

        <FormField error={errors.password}>
          <Input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            error={!!errors.password}
            disabled={isLoading}
            autoComplete="current-password"
          />
        </FormField>

        <div className="text-right pt-1">
          <Link
            href="/forgot-password"
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        <div className="pt-3">
          <Button
            type="submit"
            className="w-full rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 h-12 transition-all duration-200 hover:scale-[1.02] disabled:hover:scale-100 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </div>
            ) : (
              "Login"
            )}
          </Button>
        </div>
        
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or</span>
          </div>
        </div>
        
        {/* Google login will only be shown if it's configured on the backend */}
        <React.Suspense fallback={<div className="h-10"></div>}>
          <GoogleLoginWrapper />
        </React.Suspense>
      </form>

      {/* Sign up link */}
      <p className="text-sm text-gray-400 animate-fade-in-up delay-500 pt-4">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}