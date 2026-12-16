'use client';

import { CardTransaction } from './card-transaction/card-transaction';
import Link from 'next/link';

import s from './_transactions.module.scss';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { ITransaction } from '@/@types';

interface ITransactionsProps {
  allTransactions?: ITransaction[];
  isLoading: boolean;
}

export const Transactions = ({
  allTransactions,
  isLoading,
}: ITransactionsProps) => {
  const isEmpty = allTransactions?.length === 0;

  return (
    <div className={s.transactions__wrapper}>
      <div className={s.transactions__header}>
        <strong>Transações</strong>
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
          allTransactions &&
          allTransactions.map((transaction) => (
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
