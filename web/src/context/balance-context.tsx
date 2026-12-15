'use client';

import { createContext, ReactNode, useMemo } from 'react';
import { useGetBalance, useGetTransactions } from '@/api';

interface IBalanceContextProps {
  balance: number;
  isLoading: boolean;
  investmentBalance: number;
  expenseBalance: number;
  revenueBalance: number;
  totalsByCategory: Record<string, { total: number; types: Set<string> }>;
  grandTotal: number;
  // allTransactions: ITransaction[];

  handleAddBalance: (value: number) => void;
}

export const BalanceContext = createContext<IBalanceContextProps | undefined>(
  undefined,
);

interface IBalanceProvider {
  children: ReactNode;
}

export function BalanceProvider({ children }: IBalanceProvider) {
  const { data: balance, isLoading } = useGetBalance();
  const { data: transactions } = useGetTransactions();

  const investmentBalance = 0;

  const revenueBalance = balance?.income;
  const expenseBalance = balance?.expense;

  const totalsByCategory = useMemo(
    () =>
      transactions?.list.reduce(
        (acc, transaction) => {
          const { category, type, amount } = transaction;
          if (!acc[category])
            acc[category] = { total: 0, types: new Set<string>() };
          acc[category].total += amount;
          acc[category].types.add(type);
          return acc;
        },
        {} as Record<string, { total: number; types: Set<string> }>,
      ),
    [transactions],
  );

  const grandTotal = balance?.balance || 0;

  // function updateFilter<K extends keyof TransactionFilters>(
  //   key: K,
  //   value: TransactionFilters[K],
  // ) {
  //   setFilters((prev) => ({
  //     ...prev,
  //     [key]: value,
  //   }));

  //   handlePageChange(1);
  // }

  const handleAddBalance = (value: number) => {
    // setBalance((prev) => {
    //   const newBalance = prev + value;
    //   return newBalance;
    // });
  };

  const contextValue = {
    balance,
    allTransactions: transactions,
    isLoading,
    investmentBalance,
    expenseBalance,
    revenueBalance,
    totalsByCategory,
    grandTotal,
    handleAddBalance,
  };

  return (
    <BalanceContext.Provider value={contextValue}>
      {children}
    </BalanceContext.Provider>
  );
}
