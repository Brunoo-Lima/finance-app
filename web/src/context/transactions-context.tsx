'use client';

import {
  TransactionCategory,
  ITransaction,
  PaymentMethod,
  TransactionType,
} from '@/@types/ITransaction';
import { useDebounce } from '@/hooks/use-debounce';
import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { keepPreviousData } from '@tanstack/react-query';
import { format } from 'date-fns';
import { useGetTransactions } from '@/api';
import { usePeriodFilter } from '@/hooks/use-period-filter';

export type TransactionFilters = {
  search: string;
  category: TransactionCategory | '';
  type: TransactionType | '';
  payment: PaymentMethod | '';
};

export type TransactionSort = {
  sortBy: 'date' | 'amount' | 'title';
  order: 'asc' | 'desc';
};

interface ITransactionsContextProps {
  page: number;
  filters: TransactionFilters;
  sort: TransactionSort;

  transactions: ITransaction[];
  totalPages: number;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;

  selectedTransaction: ITransaction | null;
  selectedTransactionId: string | null;
  deleteDataUser: boolean;

  handlePageChange: (page: number) => void;
  updateFilters: (values: Partial<TransactionFilters>) => void;
  clearFilters: () => void;
  updateSort: (values: Partial<TransactionSort>) => void;
  handleSelectedTransactionId: (id: string) => void;
  handleSelectedTransaction: (transaction: ITransaction) => void;
  handleDeleteDataUser: () => void;
}

export const TransactionsContext = createContext<
  ITransactionsContextProps | undefined
>(undefined);

const PAGE_SIZE = 10;
const SORT_FIELDS = ['date', 'amount', 'title'] as const;

type ParamValue = string | number | undefined;

export const TransactionsProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);
  const [selectedTransaction, setSelectedTransaction] =
    useState<ITransaction | null>(null);
  const [deleteDataUser, setDeleteDataUser] = useState(false);

  const { from, to } = usePeriodFilter();

  const page = Math.max(Number(searchParams.get('page')) || 1, 1);
  const urlSearch = searchParams.get('search') ?? '';

  const sortByParam = searchParams.get('sortBy');
  const sort: TransactionSort = {
    sortBy: SORT_FIELDS.includes(sortByParam as TransactionSort['sortBy'])
      ? (sortByParam as TransactionSort['sortBy'])
      : 'date',
    order: searchParams.get('order') === 'asc' ? 'asc' : 'desc',
  };

  // search local, o resto vem da URL
  const [searchInput, setSearchInput] = useState(urlSearch);

  const filters: TransactionFilters = {
    search: searchInput,
    category: (searchParams.get('category') ??
      '') as TransactionFilters['category'],
    type: (searchParams.get('type') ?? '') as TransactionFilters['type'],
    payment: (searchParams.get('payment') ??
      '') as TransactionFilters['payment'],
  };

  // ---- escreve na URL ----
  const setParams = useCallback(
    (values: Record<string, ParamValue>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(values).forEach(([key, value]) => {
        if (value === undefined || value === '') params.delete(key);
        else params.set(key, String(value));
      });

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    const next = debouncedSearch.trim();
    if (next !== urlSearch) setParams({ search: next, page: undefined });
  }, [debouncedSearch]);

  // volta pra página 1 quando o período do calendário muda
  useEffect(() => {
    if (page !== 1) setParams({ page: undefined });
  }, [from, to]);

  const { data, isLoading, isFetching, isError } = useGetTransactions(
    {
      page,
      size: PAGE_SIZE,
      sort: `${sort.sortBy},${sort.order}`,
      search: urlSearch || undefined,
      category: filters.category || undefined,
      type: filters.type || undefined,
      payment: filters.payment || undefined,
      from: from ? format(from, 'yyyy-MM-dd') : undefined,
      to: to ? format(to, 'yyyy-MM-dd') : undefined,
    },
    { placeholderData: keepPreviousData },
  );

  const handlePageChange = (p: number) =>
    setParams({ page: p === 1 ? undefined : p });

  const updateFilters = (values: Partial<TransactionFilters>) => {
    const { search, ...rest } = values;

    if (search !== undefined) setSearchInput(search); // vai pra URL via debounce

    if (Object.keys(rest).length > 0) {
      setParams({ ...rest, page: undefined });
    }
  };

  const clearFilters = () => {
    setSearchInput('');
    setParams({
      search: undefined,
      category: undefined,
      type: undefined,
      payment: undefined,
      page: undefined,
    });
  };

  const updateSort = (values: Partial<TransactionSort>) =>
    setParams({ ...values, page: undefined });

  const contextValue: ITransactionsContextProps = {
    page,
    filters,
    sort,
    transactions: data?.list ?? [],
    totalPages: data?.totalPages ?? 1,
    isLoading,
    isFetching,
    isError,
    selectedTransaction,
    selectedTransactionId,
    deleteDataUser,
    handlePageChange,
    updateFilters,
    clearFilters,
    updateSort,
    handleSelectedTransactionId: setSelectedTransactionId,
    handleSelectedTransaction: setSelectedTransaction,
    handleDeleteDataUser: () => setDeleteDataUser(true),
  };

  return (
    <TransactionsContext.Provider value={contextValue}>
      {children}
    </TransactionsContext.Provider>
  );
};
