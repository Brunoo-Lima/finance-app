'use client';

import { CardTransaction } from './card-transaction/card-transaction';
import Link from 'next/link';

import s from './_transactions.module.scss';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { useTransactions } from '@/hooks/use-transactions';

export const Transactions = () => {
  const { transactions, isLoading } = useTransactions();
  const isEmpty = transactions?.length === 0;

  const recent = transactions.slice(0, 6) ?? [];

  return (
    <div className={s.transactions__wrapper}>
      <div className={s.transactions__header}>
        <strong>Transações recentes</strong>
        <Link href={'/transacoes'} className={s.link__more}>
          Ver mais
        </Link>
      </div>
      <div className={s.transactions__list}>
        {isLoading ? (
          <div className={s.bars__loading}>
            <Skeleton type="title" width={'100%'} />
            <Skeleton type="title" width={'100%'} />
          </div>
        ) : (
          recent.map((transaction) => (
            <CardTransaction key={transaction.id} transaction={transaction} />
          ))
        )}

        {isEmpty && !isLoading && (
          <span className={s.transactions__empty}>
            Nenhuma transação encontrada
          </span>
        )}
      </div>
    </div>
  );
};
