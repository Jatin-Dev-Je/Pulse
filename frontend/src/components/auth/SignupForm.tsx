"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { useAuth } from "@/hooks/useAuth";
import { GoogleLoginWrapper } from "@/components/auth/GoogleLoginWrapper";

interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

export function SignupForm() {
  const [formData, setFormData] = React.useState<SignupFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isLoading, setIsLoading] = React.useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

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
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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

  const { register } = useAuth();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});

    try {
      // Call register API
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      });
      
      // Redirect to login page with success message
      window.location.href = '/login?registered=success';
      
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
        setErrors({ general: apiError.message || "Registration failed. Please try again." });
      }
    } finally {
      setIsLoading(false);
    }
  };

  // No longer needed as we use the GoogleLogin component

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errors.general && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
          {errors.general}
        </div>
      )}

      <FormField error={errors.name}>
        <Input
          name="name"
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={handleInputChange}
          error={!!errors.name}
          disabled={isLoading}
          autoComplete="name"
        />
      </FormField>

      <FormField error={errors.email}>
        <Input
          name="email"
          type="email"
          placeholder="Email"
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
          autoComplete="new-password"
        />
      </FormField>

      <FormField error={errors.confirmPassword}>
        <Input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          error={!!errors.confirmPassword}
          disabled={isLoading}
          autoComplete="new-password"
        />
      </FormField>

      <div className="pt-2">
        <Button
          type="submit"
          className="w-full rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 h-12 transition-all duration-200 hover:scale-[1.02] disabled:hover:scale-100 disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating Account...
            </div>
          ) : (
            "Create Account"
          )}
        </Button>
      </div>

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-white/20" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-[#2D1B55] px-3 text-gray-400 font-medium">OR</span>
        </div>
      </div>

      <React.Suspense fallback={<div className="h-10"></div>}>
        <GoogleLoginWrapper />
      </React.Suspense>

      <p className="text-center text-sm text-gray-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-4"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}