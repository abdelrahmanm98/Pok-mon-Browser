'use client';

import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

let HeroUIProvider: React.ComponentType<{ children: React.ReactNode }> = ({
  children,
}) => <>{children}</>;

try {
  const { HeroUIProvider: ImportedHeroUIProvider } = await import(
    '@heroui/react'
  );
  HeroUIProvider = ImportedHeroUIProvider;
} catch (error) {
  console.warn('Hero UI Provider not available, using passthrough');
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
    mutations: {
      retry: 1,
    },
  },
});

interface QueryProviderProps {
  children: React.ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <HeroUIProvider>{children}</HeroUIProvider>
    </QueryClientProvider>
  );
}
