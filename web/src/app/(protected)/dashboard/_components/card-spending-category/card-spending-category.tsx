'use client';

import { BarProgress } from '@/components/shared/bar-progress/bar-progress';
import s from './_card-category.module.scss';
import { getCategoryLabel } from '@/app/(protected)/transacoes/_constants';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { ITransaction, TransactionCategory } from '@/@types';
import { useExpensesByCategory } from '@/hooks/use-expenses-by-category';
import { useGetBalance } from '@/api';

interface ICardSpendingCategoryProps {
  transactions?: { list: ITransaction[] };
}

export const CardSpendingCategory = ({
  transactions,
}: ICardSpendingCategoryProps) => {
  const { isLoading } = useGetBalance();
  const expensesByCategory = useExpensesByCategory(transactions);

  const isEmpty = expensesByCategory.length === 0;
  const totalExpenses = expensesByCategory.reduce((acc, c) => acc + c.total, 0);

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
