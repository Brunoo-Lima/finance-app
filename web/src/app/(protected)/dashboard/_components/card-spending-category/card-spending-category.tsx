'use client';

import { BarProgress } from '@/components/shared/bar-progress/bar-progress';
import s from './_card-category.module.scss';
import { getCategoryLabel } from '@/app/(protected)/transacoes/_constants';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { TransactionCategory } from '@/@types';
import { useGetTransactionsByCategory } from '@/api';
import Link from 'next/link';

interface ICardSpendingCategoryProps {
  from?: string;
  to?: string;
}

export const CardSpendingCategory = ({
  from,
  to,
}: ICardSpendingCategoryProps) => {
  const { data: expenses = [], isLoading } = useGetTransactionsByCategory({
    from,
    to,
  });

  const top5 = expenses.slice(0, 5);
  const isEmpty = !isLoading && top5.length === 0;
  const totalExpenses = expenses.reduce((acc, c) => acc + c.total, 0);

  return (
    <div
      className={`${s.card__spending__category__container} ${isEmpty && s.card__empty}`}
    >
      <div className={s.sub__header}>
        <strong>Maiores gastos por categoria</strong>

        <Link href={'/transacoes'} className={s.link__more}>
          Ver mais
        </Link>
      </div>

      <div className={s.bars__progress}>
        {isLoading ? (
          <div className={s.bars__loading}>
            <Skeleton type="title" width={'100%'} />
            <Skeleton type="title" width={'100%'} />
          </div>
        ) : (
          top5.slice(0, 5).map(({ category, total }) => {
            const percentage =
              totalExpenses > 0 ? Math.round((total / totalExpenses) * 100) : 0;

            return (
              <BarProgress
                key={category}
                title={getCategoryLabel(category as TransactionCategory)}
                percentage={percentage}
                value={total}
              />
            );
          })
        )}

        {isEmpty && !isLoading && (
          <span className={s.transactions__empty}>Nenhum gasto encontrado</span>
        )}
      </div>
    </div>
  );
};
