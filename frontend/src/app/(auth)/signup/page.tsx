import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <AuthLayout 
      title="Create your Pulse account"
      subtitle="Join thousands of students learning smarter with AI"
    >
      <SignupForm />
    </AuthLayout>
  );
}
