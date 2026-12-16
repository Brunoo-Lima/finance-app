'use client';

import { createContext, ReactNode, useMemo } from 'react';
import { useGetBalance, useGetTransactions } from '@/api';
import { IBalance } from '@/@types';

interface IBalanceContextProps {
  accountBalance: IBalance | undefined;
  isLoading: boolean;
  investmentBalance: number;
  expenseBalance: number;
  revenueBalance: number;
  expensesByCategory: { category: string; total: number }[];
  grandTotal: number;
  handleAddBalance: (value: number) => void;
}

export const BalanceContext = createContext<IBalanceContextProps | undefined>(
  undefined,
);

interface IBalanceProvider {
  children: ReactNode;
}

export function BalanceProvider({ children }: IBalanceProvider) {
  const { data: accountBalance, isLoading } = useGetBalance();
  const { data: transactions } = useGetTransactions();

  const investmentBalance = 0;
  const revenueBalance = accountBalance?.income ?? 0;
  const expenseBalance = accountBalance?.expense ?? 0;

  const expensesByCategory = useMemo(() => {
    const list = transactions?.list ?? [];

    const totals = list.reduce<Record<string, number>>((acc, t) => {
      if (t.type !== 'DESPESA') return acc;
      acc[t.category] = (acc[t.category] ?? 0) + t.amount;
      return acc;
    }, {});

    return Object.entries(totals)
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  const grandTotal = accountBalance?.balance || 0;

  const handleAddBalance = (value: number) => {
    // setBalance((prev) => {
    //   const newBalance = prev + value;
    //   return newBalance;
    // });
  };

  const contextValue = useMemo(
    () => ({
      accountBalance,
      isLoading,
      investmentBalance,
      expenseBalance,
      revenueBalance,
      expensesByCategory,
      grandTotal,
      handleAddBalance,
    }),
    [
      accountBalance,
      isLoading,
      expenseBalance,
      revenueBalance,
      expensesByCategory,
      grandTotal,
    ],
  );

  return (
    <BalanceContext.Provider value={contextValue}>
      {children}
    </BalanceContext.Provider>
  );
}
