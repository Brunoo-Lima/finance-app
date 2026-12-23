'use client';

import { userKeys } from '@/api';
import { ApiError } from '@/api/errors';
import { AuthProvider } from '@/context/auth-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        // Erros do cliente são respostas definitivas; apenas falhas transitórias são objeto de nova tentativa.
        retry: (failureCount, error) =>
          failureCount < 2 &&
          !(error instanceof ApiError && error.status < 500),
      },
    },
  });
}

export const ProviderGlobal = ({ children }: { children: React.ReactNode }) => {
  const [queryClient] = useState(createQueryClient);

  useEffect(() => {
    const onUnauthorized = () => {
      queryClient.setQueryData(userKeys.me(), null);
    };

    window.addEventListener('api:unauthorized', onUnauthorized);
    return () => window.removeEventListener('api:unauthorized', onUnauthorized);
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{children}</AuthProvider>
    </QueryClientProvider>
  );
};
