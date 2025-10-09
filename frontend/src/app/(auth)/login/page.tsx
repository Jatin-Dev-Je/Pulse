import { SimpleAuthLayout } from "@/components/auth/SimpleAuthLayout";
import { LoginFormWithAuth } from "@/components/auth/LoginFormWithAuth";

export default function LoginPage() {
  return (
    <SimpleAuthLayout>
      <LoginFormWithAuth />
    </SimpleAuthLayout>
  );
}
