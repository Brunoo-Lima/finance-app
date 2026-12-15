'use client';

import {
  TransactionCategory,
  ITransaction,
  PaymentMethod,
  TransactionType,
} from '@/@types/ITransaction';
import { usePagination } from '@/hooks/use-pagination';
import { createContext, ReactNode, useMemo, useState } from 'react';
import { endOfMonth, startOfMonth } from 'date-fns';
import { useDashboard } from '@/hooks/use-dashboard';
import { useCreateTransaction } from '@/api';

export const TransactionsContext = createContext<
  ITransactionsContextProps | undefined
>(undefined);

interface ITransactionsContextProps {
  page: number;
  filters: TransactionFilters;
  selectedTransactionId: string | null;
  deleteDataUser: boolean;
  allTransactions: ITransaction[];

  handlePageChange: (page: number) => void;
  handleSelectedTransactionId: (id: string) => void;
  handleDeleteDataUser: () => void;

  // updateFilter: <K extends keyof TransactionFilters>(
  //   key: K,
  //   value: TransactionFilters[K],
  // ) => void;

  updateFilters: (values: Partial<TransactionFilters>) => void;
  clearFilters: () => void;
}

interface ITransactionsProvider {
  children: ReactNode;
}

type TransactionFilters = {
  search: string;
  category: TransactionCategory | '';
  type: TransactionType | '';
  payment: PaymentMethod | '';
};

const initialFilters: TransactionFilters = {
  search: '',
  category: '',
  type: '',
  payment: '',
};

export function TransactionsProvider({ children }: ITransactionsProvider) {
  const [transactions, setTransactions] = useState<ITransaction[]>([]);
  const [filters, setFilters] = useState(initialFilters);

  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const [deleteDataUser, setDeleteDataUser] = useState<boolean>(false);
  const itemsPerPage = 7;
  const { from, to } = useDashboard();

  const transactionMutation = useCreateTransaction();

  const { search, category, type, payment } = filters;

  const filtered = useMemo(() => {
    return transactions.filter((item) => {
      const matchesSearch =
        !search.trim() ||
        item.title.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = !category || item.category === category;
      const matchesType = !type || item.type === type;
      const matchesPayment = !payment || item.payment === payment;

      return matchesSearch && matchesCategory && matchesType && matchesPayment;
    });
  }, [transactions, filters]);

  const { page, handlePageChange } = usePagination(filtered, itemsPerPage);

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

  const updateFilters = (values: Partial<TransactionFilters>) => {
    setFilters((prev) => ({
      ...prev,
      ...values,
    }));

    handlePageChange(1);
  };

  // async function addTransaction(transaction: Omit<ITransaction, 'id'>) {
  //   try {
  //     await transactionMutation.mutateAsync(transaction);
  //   } catch (error) {
  //     toast.error(getErrorMessage(error));
  //   }
  // }

  const handleSelectedTransactionId = (id: string) => {
    setSelectedTransactionId(id);
  };

  const handleDeleteDataUser = () => {
    setDeleteDataUser(true);
  };

  const contextValue = {
    page,
    selectedTransactionId,
    filters,
    updateFilters,
    clearFilters: () => setFilters(initialFilters),
    deleteDataUser,
    allTransactions: transactions,
    handlePageChange,
    handleSelectedTransactionId,
    handleDeleteDataUser,
  };

  return (
    <TransactionsContext.Provider value={contextValue}>
      {children}
    </TransactionsContext.Provider>
  );
}
