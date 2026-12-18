'use client';

import { Transactions } from './transactions/transactions';
import s from './_dash.module.scss';
import { CardPieChart } from './card-pie-chart/card-pie-chart';
import { CardSpendingCategory } from './card-spending-category/card-spending-category';
import { CardGoals } from './card-goals/card-goals';
import { CardLineChart } from './card-line-chart/card-line-chart';
import { useGetGoals, useGetTransactions } from '@/api';
import { Stats } from './stats/stats';
import { usePeriodFilter } from '@/hooks/use-period-filter';

export const DashLayout = () => {
  const { from, to } = usePeriodFilter();

  const { data: allGoals, isLoading: isLoadingGoals } = useGetGoals({
    size: 5,
  });
  const { data: recentTransactions, isLoading: isLoadingRecent } =
    useGetTransactions({
      size: 7,
      from: from ?? undefined,
      to: to ?? undefined,
    });
  const { data: allTransactions, isLoading: isLoadingTransactions } =
    useGetTransactions({
      size: 1000,
      from: from ?? undefined,
      to: to ?? undefined,
    });

  return (
    <div className={s.dash__wrapper}>
      <Stats />

      <div className={s.management}>
        <div className={s.charts__container}>
          <CardPieChart
            allTransactions={allTransactions?.list}
            isLoading={isLoadingTransactions}
          />
          <CardLineChart
            allTransactions={allTransactions?.list}
            isLoading={isLoadingTransactions}
          />
        </div>

        <Transactions
          allTransactions={recentTransactions?.list}
          isLoading={isLoadingRecent}
        />
      </div>

      <div className={s.cards__resumes}>
        {/* <CardNextAccounts /> */}
        <CardGoals allGoals={allGoals?.list} isLoading={isLoadingGoals} />
        <CardSpendingCategory
          transactions={allTransactions}
          isLoading={isLoadingTransactions}
        />
        {/* <CardBudget /> */}
      </div>
    </div>
  );
};
