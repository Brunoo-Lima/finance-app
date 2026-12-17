'use client';

import { BarProgress } from '@/components/shared/bar-progress/bar-progress';
import s from './_card-category.module.scss';
import { getCategoryLabel } from '@/app/(protected)/transacoes/_constants';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { useBalance } from '@/hooks/use-balance';
import { TransactionCategory } from '@/@types';

export const CardSpendingCategory = () => {
  const { expensesByCategory, grandTotal, isLoading } = useBalance();
  const isEmpty = expensesByCategory.length === 0;

  return (
    <div
      className={`${s.card__spending__category__container} ${isEmpty && s.card__empty}`}
    >
      <div className={s.sub__header}>
        <strong>Gastos por categoria</strong>
      </div>

      <div className={s.bars__progress}>
        {isLoading ? (
          <div className={s.bars__loading}>
            <Skeleton type="title" width={'100%'} />
            <Skeleton type="title" width={'100%'} />
          </div>
        ) : (
          expensesByCategory.map(({ category, total }) => {
            const percentage = Math.round((total / grandTotal) * 100);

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
