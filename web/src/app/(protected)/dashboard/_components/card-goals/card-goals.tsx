'use client';

import s from './_card-goals.module.scss';
import { Skeleton } from '@/components/ui/loading/skeleton-pulse/skeleton-pulse';
import { BarProgress } from '@/components/shared/bar-progress/bar-progress';
import { IGoal } from '@/@types';

// const BarProgress = dynamic(
//   () =>
//     import('@/components/ui/bar-progress/bar-progress').then(
//       (mod) => mod.BarProgress,
//     ),
//   { ssr: false },
// );

interface ICardGoalsProps {
  allGoals?: IGoal[];
  isLoading: boolean;
}

export const CardGoals = ({ allGoals, isLoading }: ICardGoalsProps) => {
  const isEmpty = allGoals?.length === 0;

  return (
    <div className={s.card__container}>
      <div className={s.sub__header}>
        <strong>Metas financeiras</strong>
      </div>

      <div className={s.bars__progress}>
        {isLoading ? (
          <div className={s.bars__loading}>
            <Skeleton type="title" width={'100%'} />
            <Skeleton type="title" width={'100%'} />
          </div>
        ) : (
          allGoals &&
          allGoals.map((goal) => {
            const percentage =
              Math.round((goal.amountSaved / goal.targetValue) * 100) || 0;

            return (
              <BarProgress
                key={goal.id}
                title={goal.title}
                percentage={percentage}
              />
            );
          })
        )}

        {isEmpty && !isLoading && (
          <span className={s.transactions__empty}>Nenhuma meta encontrada</span>
        )}
      </div>
    </div>
  );
};
