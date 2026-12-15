'use client';

import { BalanceContext } from '@/context/balance-context';
import { useContext } from 'react';

export const useBalance = () => {
  const context = useContext(BalanceContext);

  if (context === undefined) {
    throw new Error('useBalance must be used within BalanceProvider');
  }
  return context;
};
