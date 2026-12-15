'use client';

import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { GoalsProvider } from '@/context/goals-context';
import { TransactionsProvider } from '@/context/transactions-context';
import { DashboardProvider } from '@/context/dashboard-context';
import { AuthValidator } from './auth-validator';
import { BalanceProvider } from '@/context/balance-context';

export const ProviderMaster = ({ children }: { children: React.ReactNode }) => {
  return (
    <NuqsAdapter>
      <AuthValidator>
        <BalanceProvider>
          <DashboardProvider>
            <TransactionsProvider>
              <GoalsProvider>{children}</GoalsProvider>
            </TransactionsProvider>
          </DashboardProvider>
        </BalanceProvider>
      </AuthValidator>
    </NuqsAdapter>
  );
};
