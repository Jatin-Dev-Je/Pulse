import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignupFormWithAuth } from "@/components/auth/SignupFormWithAuth";

export default function SignupPage() {
  return (
    <AuthLayout 
      title="Create your Pulse account"
      subtitle="Join thousands of students learning smarter with AI"
    >
      <SignupFormWithAuth />
    </AuthLayout>
  );
}
