import { SimpleAuthLayout } from "@/components/auth/SimpleAuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <SimpleAuthLayout>
      <LoginForm />
    </SimpleAuthLayout>
  );
}
