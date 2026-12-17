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
import { TransactionCategory } from '@/@types';

const TableData = dynamic(
  () => import('./table-data/table-data').then((mod) => mod.TableData),
  {
    ssr: false,
    loading: () => <Loading />,
  },
);

export const Transactions = () => {
  const {
    handlePageChange,
    filters,
    updateFilters,
    transactions,
    page,
    totalPages,
  } = useTransactions();

  const deleteMutation = useDeleteTransaction({
    onSuccess: () => {
      toast.success('Transação deletada com sucesso!');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleDeleteTransaction = (id: string) => {
    deleteMutation.mutate(id);
  };

  if (!transactions) {
    return <Skeleton />;
  }

  const isEmpty = transactions?.length === 0;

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

      <TableData
        data={transactions ?? []}
        isEmpty={isEmpty}
        onDelete={handleDeleteTransaction}
      />

      {!isEmpty && transactions.length > 1 && (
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
