import { QueryClient } from '@tanstack/react-query';
import { CACHE_CONFIG } from '../constants/api';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_CONFIG.staleTime,
      gcTime: CACHE_CONFIG.cacheTime,
      refetchOnWindowFocus: CACHE_CONFIG.refetchOnWindowFocus,
      retry: CACHE_CONFIG.retry,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
    mutations: {
      retry: 1,
    },
  },
});
