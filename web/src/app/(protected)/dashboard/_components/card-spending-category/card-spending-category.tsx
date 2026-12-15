'use client';

import { BarProgress } from '@/components/ui/bar-progress/bar-progress';
import s from './_card-category.module.scss';
import { getCategoryLabel } from '@/app/(protected)/transacoes/_constants';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { useBalance } from '@/hooks/use-balance';
import { TransactionCategory } from '@/@types';

export const CardSpendingCategory = () => {
  const { totalsByCategory, grandTotal, isLoading } = useBalance();
  const isEmpty = totalsByCategory === 0;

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
          Object.entries(totalsByCategory).map(([category, data]) => {
            const percentage = Math.round((data.total / grandTotal) * 100);

            return (
              <BarProgress
                key={category}
                title={getCategoryLabel(category as TransactionCategory)}
                percentage={percentage}
                value={data.total}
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
