'use client';

import s from './_card-line.chart.module.scss';
import dynamic from 'next/dynamic';
import Loading from '@/components/ui/loading/loading';
import { ITransaction } from '@/@types';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { usePeriodFilter } from '@/hooks/use-period-filter';

const LineChartCustom = dynamic(
  () => import('@/components/shared/charts/line-chart/line-chart-custom'),
  { ssr: false, loading: () => <Loading size={32} /> },
);

interface ICardLineChartProps {
  allTransactions?: ITransaction[];
  isLoading: boolean;
}

export const CardLineChart = ({
  allTransactions,
  isLoading,
}: ICardLineChartProps) => {
  const { filterMode, selectedMonth, selectedYear } = usePeriodFilter();

  return (
    <div className={s.card__line__chart__container}>
      <div className={s.sub__header}>
        <strong>Quantidade de transações</strong>
      </div>

      <div className={s.line__chart__container}>
        {isLoading ? (
          <Skeleton />
        ) : (
          allTransactions && (
            <div className={s.chart__container}>
              <LineChartCustom
                data={allTransactions}
                year={selectedYear}
                month={selectedMonth}
                filterMode={filterMode}
              />
            </div>
          )
        )}
      </div>
    </div>
  );
};
