'use client';

import s from './_transactions.module.scss';
import { FilterIcon } from 'lucide-react';
import { useTransactions } from '@/hooks/use-transactions';
import { Pagination } from '@/components/shared/pagination/pagination';
import { Dropdown } from '@/components/ui/dropdown/dropdown';
import { InputSearch } from '@/components/ui/input/input-search/input-search';
import { Filters } from './filters/filters';
import dynamic from 'next/dynamic';
import Loading from '@/components/ui/loading/loading';
import { ButtonCalendar } from '../../dashboard/_components/button-calendar/button-calendar';
import { useDeleteTransaction } from '@/api';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { transactionTypeList } from '@/utils/transaction-type-list';
import { toast } from 'sonner';
import { getErrorMessage } from '@/utils/error-get-message';
import { useGetTransactionsByCategory } from '@/api';
import { BarProgress } from '@/components/shared/bar-progress/bar-progress';
import { getCategoryLabel } from '../_constants';
import { TransactionCategory } from '@/@types';
import { formatCurrencyBR } from '@/utils/format-currency';
import { useState } from 'react';
import { usePeriodFilter } from '@/hooks/use-period-filter';

const TableData = dynamic(
  () => import('./table-data/table-data').then((mod) => mod.TableData),
  {
    ssr: false,
    loading: () => <Loading />,
  },
);

export const Transactions = () => {
  const [activeTab, setActiveTab] = useState<'table' | 'categories'>('table');
  const {
    handlePageChange,
    filters,
    updateFilters,
    transactions,
    page,
    totalPages,
  } = useTransactions();
  const { from, to } = usePeriodFilter();

  const deleteMutation = useDeleteTransaction({
    onSuccess: () => {
      toast.success('Transação deletada com sucesso!');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const { data: expensesByCategory, isLoading: isLoadingCategories } =
    useGetTransactionsByCategory({
      from: from ?? undefined,
      to: to ?? undefined,
    });

  const handleDeleteTransaction = (id: string) => {
    deleteMutation.mutate(id);
  };

  if (!transactions) {
    return <Skeleton />;
  }

  const isEmpty = transactions?.length === 0;
  const totalExpenses = (expensesByCategory ?? []).reduce(
    (total, item) => total + item.total,
    0,
  );

  return (
    <div className={s.transactions__wrapper}>
      <div className={s.header__transactions}>
        <InputSearch
          placeholder="Pesquisar transação"
          value={filters.search}
          onChange={(e) =>
            updateFilters({
              search: e.target.value,
            })
          }
        />

        <div className={s.filters__container}>
          <ButtonCalendar />

          <Dropdown
            classNameWrapper={s.dropdown__custom}
            options={[
              {
                label: 'Todas',
                value: '',
              },
              ...transactionTypeList,
            ]}
            icon={<FilterIcon size={16} color="#ffffff" />}
            value={filters.type}
            onChange={(e) => updateFilters({ type: e as any })}
            placeholder="Selecione"
          />

          <Filters />
        </div>
      </div>

      <div
        className={s.tabs}
        role="tablist"
        aria-label="Visualização das transações"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'table'}
          className={activeTab === 'table' ? s.tab__active : s.tab}
          onClick={() => setActiveTab('table')}
        >
          Transações
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'categories'}
          className={activeTab === 'categories' ? s.tab__active : s.tab}
          onClick={() => setActiveTab('categories')}
        >
          Gastos por categoria
        </button>
      </div>

      {activeTab === 'table' ? (
        <TableData
          data={transactions ?? []}
          isEmpty={isEmpty}
          onDelete={handleDeleteTransaction}
        />
      ) : (
        <div className={s.categories__list} role="tabpanel">
          {isLoadingCategories ? (
            <Skeleton />
          ) : expensesByCategory?.length ? (
            expensesByCategory.map(({ category, total }) => (
              <BarProgress
                key={category}
                title={getCategoryLabel(category as TransactionCategory)}
                percentage={
                  totalExpenses ? Math.round((total / totalExpenses) * 100) : 0
                }
                value={total}
              />
            ))
          ) : (
            <span>Nenhum gasto por categoria encontrado</span>
          )}
          {expensesByCategory?.length ? (
            <strong>Total de gastos: {formatCurrencyBR(totalExpenses)}</strong>
          ) : null}
        </div>
      )}

      {activeTab === 'table' && !isEmpty && transactions.length > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          marginLeft="auto"
        />
      )}
    </div>
  );
};
