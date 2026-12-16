'use client';

import { useTransactions } from '@/hooks/use-transactions';
import { AddButtonExport } from './add-button-export';
import { AddButtonTransaction } from './add-button-transaction';

export const ActionsHeader = () => {
  const { transactions } = useTransactions();

  return (
    <>
      <AddButtonExport data={transactions} />
      <AddButtonTransaction />
    </>
  );
};
