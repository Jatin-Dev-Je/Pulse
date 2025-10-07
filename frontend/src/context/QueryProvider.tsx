'use client';

import type { ReactNode } from "react";

/**
 * Placeholder provider for TanStack Query. Swap with actual QueryClientProvider
 * once @tanstack/react-query is installed and configured.
 */
export function QueryProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
