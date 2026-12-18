'use client';

import s from './stats-cards.module.scss';
import {
  Card,
  CardContent,
  CardHeader,
  CardIcon,
  CardTitle,
} from '@/components/ui/card/card';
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
        <Card style={{ backgroundColor: '#ffffff1a' }}>
          <CardHeader>
            <CardIcon background="#FFFFFF14">
              <TargetIcon size={16} color="#ffffff" />
            </CardIcon>

            <CardTitle>Metas ativas</CardTitle>
          </CardHeader>

          <CardContent>
            <h2>{allGoals.length || 0}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardIcon background="#39BE0014">
              <TrendingUpIcon size={16} color="#39BE00" />
            </CardIcon>

            <CardTitle>Total Geral</CardTitle>
          </CardHeader>

          <CardContent>
            <h2>{formatCurrencyBR(totalOverall ?? 0)}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardIcon background="#39BE0014">
              <DollarSignIcon size={16} color="#39BE00" />
            </CardIcon>

            <CardTitle>Total economizado</CardTitle>
          </CardHeader>

          <CardContent>
            <h2>{formatCurrencyBR(totalAchieved ?? 0)}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardIcon background="#FFFFFF14">
              <CalendarDaysIcon size={16} color="#ffffff" />
            </CardIcon>

            <CardTitle>Contribuição Mensal</CardTitle>
          </CardHeader>

          <CardContent>
            <h2>{formatCurrencyBR(totalContributionMonthly ?? 0)}</h2>
          </CardContent>
        </Card>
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
