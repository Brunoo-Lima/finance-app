import { ITransaction } from '@/@types';
import { useMemo } from 'react';

export const useExpensesByCategory = (transactions?: {
  list: ITransaction[];
}) =>
  useMemo(() => {
    const totals = (transactions?.list ?? []).reduce<Record<string, number>>(
      (acc, t) => {
        if (t.type !== 'DESPESA') return acc;
        acc[t.category] = (acc[t.category] ?? 0) + t.amount;
        return acc;
      },
      {},
    );

    return Object.entries(totals)
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);
