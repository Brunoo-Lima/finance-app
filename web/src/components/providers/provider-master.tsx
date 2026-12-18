'use client';

import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { GoalsProvider } from '@/context/goals-context';
import { TransactionsProvider } from '@/context/transactions-context';
import { AuthValidator } from './auth-validator';

export const ProviderMaster = ({ children }: { children: React.ReactNode }) => {
  return (
    <NuqsAdapter>
      <AuthValidator>
        <TransactionsProvider>
          <GoalsProvider>{children}</GoalsProvider>
        </TransactionsProvider>
      </AuthValidator>
    </NuqsAdapter>
  );
};
