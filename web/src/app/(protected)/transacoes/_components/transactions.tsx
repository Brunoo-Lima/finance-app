'use client';

import s from './_transactions.module.scss';
import { FilterIcon } from 'lucide-react';
import { useTransactions } from '@/hooks/use-transactions';
import { Pagination } from '@/components/ui/pagination/pagination';
import { Dropdown } from '@/components/ui/dropdown/dropdown';
import { InputSearch } from '@/components/ui/input/input-search/input-search';
import { Filters } from './filters/filters';
import dynamic from 'next/dynamic';
import Loading from '@/components/ui/loading/loading';
import { ButtonCalendar } from '../../dashboard/_components/button-calendar/button-calendar';
import { useGetTransactions } from '@/api';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { transactionTypeList } from '@/utils/transaction-type-list';

const TableData = dynamic(
  () => import('./table-data/table-data').then((mod) => mod.TableData),
  {
    ssr: false,
    loading: () => <Loading />,
  },
);

export const Transactions = () => {
  const { handlePageChange, page, filters, updateFilters } = useTransactions();

  const { data: transactions } = useGetTransactions({ page, size: 10 });

  if (!transactions) {
    return <Skeleton />;
  }

  const isEmpty = transactions.list.length === 0;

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
            onChange={(e) => updateFilters({ type: e })}
            placeholder="Selecione"
          />

          <Filters />
        </div>
      </div>

      <TableData data={transactions.list} isEmpty={isEmpty} />

      {!isEmpty && transactions.list.length > 1 && (
        <Pagination
          currentPage={transactions.page}
          totalPages={transactions.totalPages}
          onPageChange={handlePageChange}
          marginLeft="auto"
        />
      )}
    </div>
  );
};
