'use client';

import dynamic from 'next/dynamic';
import s from './_card-pie.module.scss';
import Loading from '@/components/ui/loading/loading';
import { ITransaction } from '@/@types';
import { useGetBalance } from '@/api';
import { usePeriodFilter } from '@/hooks/use-period-filter';

const PieChartCustom = dynamic(
  () => import('@/components/shared/charts/pie-chart/pie-chart-custom'),
  { ssr: false, loading: () => <Loading size={32} /> },
);

interface ICardPieChartProps {
  allTransactions?: ITransaction[];
  isLoading: boolean;
}

export const CardPieChart = ({
  allTransactions,
  isLoading,
}: ICardPieChartProps) => {
  const { from, to } = usePeriodFilter();
  const { data: accountBalance } = useGetBalance({
    from: from ?? undefined,
    to: to ?? undefined,
  });

  const income = accountBalance?.income ?? 0;
  const expense = accountBalance?.expense ?? 0;
  const invested = accountBalance?.invested ?? 0;

  const total = income + expense + invested;

  const data = [
    { name: 'Ganhos', value: income, fill: '#39be00' },
    { name: 'Gastos', value: expense, fill: '#EF4444' },
    { name: 'Investimentos', value: invested, fill: '#ffffff' },
  ];

  const toPercentage = (value: number) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  const revenuePercentage = toPercentage(income);
  const expensePercentage = toPercentage(expense);
  const investmentPercentage = toPercentage(invested);

  const isEmpty = allTransactions?.length === 0;

  return (
    <div className={s.card__pie__chart_container}>
      {isEmpty && !isLoading ? (
        <span>Não há dados</span>
      ) : (
        <div className={s.chart__container}>
          <PieChartCustom data={data} />
        </div>
      )}

      <div className={s.legend}>
        <ul>
          <li>
            <p>
              <span className={s.dot} style={{ background: '#39be00' }} />
              Ganhos
            </p>
            <b>{revenuePercentage}%</b>
          </li>
          <li>
            <p>
              <span className={s.dot} style={{ background: '#EF4444' }} />
              Gastos
            </p>
            <b>{expensePercentage}%</b>
          </li>
          <li>
            <p>
              <span className={s.dot} style={{ background: '#ffffff' }} />
              Investimentos
            </p>
            <b>{investmentPercentage}%</b>
          </li>
        </ul>
      </div>
    </div>
  );
};
