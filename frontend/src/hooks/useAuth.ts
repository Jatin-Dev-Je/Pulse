import { useAuthContext } from "@/context/AuthProvider";

export function useAuth() {
  const { isAuthenticated, setIsAuthenticated } = useAuthContext();

  return {
    isAuthenticated,
    login: () => setIsAuthenticated(true),
    logout: () => setIsAuthenticated(false),
  };
}
