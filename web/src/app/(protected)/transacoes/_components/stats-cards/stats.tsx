'use client';

import s from './_stats.module.scss';
import { StatsCards } from './stats-cards';
import { usePeriodFilter } from '@/hooks/use-period-filter';
import { format } from 'date-fns';

export const Stats = () => {
  const { from, to } = usePeriodFilter();

  return (
    <div className={s.cards__wrapper}>
      <StatsCards
        balanceParams={{
          from: from ? format(from, 'yyyy-MM-dd') : undefined,
          to: to ? format(to, 'yyyy-MM-dd') : undefined,
        }}
      />
    </div>
  );
};
