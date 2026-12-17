'use client';

import s from './stats-cards.module.scss';
import { Card } from '@/components/ui/card/card';
import {
  CalendarDaysIcon,
  DollarSignIcon,
  TargetIcon,
  TrendingUpIcon,
} from 'lucide-react';
import { memo, useMemo } from 'react';
import { BarProgress } from '@/components/shared/bar-progress/bar-progress';
import { formatCurrencyBR } from '@/utils/format-currency';
import { IGoal } from '@/@types';

const MemoizedBarProgress = memo(BarProgress);

interface IStatsCardsProps {
  allGoals: IGoal[];
}

export const StatsCards = ({ allGoals }: IStatsCardsProps) => {
  const totalContributionMonthly = useMemo(
    () => allGoals.reduce((acc, item) => item.monthlyContribution + acc, 0),
    [allGoals],
  );

  const totalAchieved = useMemo(
    () => allGoals.reduce((acc, goal) => acc + goal.amountSaved, 0),
    [allGoals],
  );

  const totalOverall = useMemo(
    () => allGoals.reduce((acc, goal) => acc + goal.targetValue, 0),
    [allGoals],
  );

  const overallPercentage = useMemo(
    () => Math.round((totalAchieved / totalOverall) * 100) || 0,
    [totalAchieved, totalOverall],
  );

  return (
    <div className={s.stats__wrapper}>
      <div className={s.stats__cards}>
        <Card
          icon={<TargetIcon size={16} color="#ffffff" />}
          backgroundIcon="#FFFFFF14"
          backgroundCustom="#ffffff1a"
          text="Metas ativas"
          value={allGoals.length || 0}
        />

        <Card
          icon={<TrendingUpIcon size={16} color="#39BE00" />}
          backgroundIcon="#39BE0014"
          text="Total Geral"
          amount={totalOverall}
        />

        <Card
          icon={<DollarSignIcon size={16} color="#39BE00" />}
          backgroundIcon="#39BE0014"
          text="Total economizado"
          amount={totalAchieved}
        />

        <Card
          icon={<CalendarDaysIcon size={16} color="#ffffff" />}
          backgroundIcon="#FFFFFF14"
          text="Contribuição Mensal"
          amount={totalContributionMonthly}
        />
      </div>

      <div className={s.card__custom__container}>
        <strong>Progresso Geral</strong>

        <MemoizedBarProgress
          title={`${formatCurrencyBR(totalAchieved)} de ${formatCurrencyBR(
            totalOverall,
          )}`}
          percentage={overallPercentage}
          backgroundProgress="#60c830"
        />
      </div>
    </div>
  );
};
