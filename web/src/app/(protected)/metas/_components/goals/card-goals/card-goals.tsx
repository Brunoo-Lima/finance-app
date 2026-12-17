'use client';

import { BarProgress } from '@/components/shared/bar-progress/bar-progress';
import { MoneyIcon, TargetIcon } from '@phosphor-icons/react/dist/ssr';
import s from './_card-goals.module.scss';
import { GoalCategory, IGoal } from '@/@types/IGoal';
import { formatCurrencyBR } from '@/utils/format-currency';
import {
  CalendarIcon,
  CircleCheckBigIcon,
  SquarePenIcon,
  Trash2Icon,
  TriangleAlertIcon,
} from 'lucide-react';
import { useState } from 'react';
import { useGoals } from '@/hooks/use-goals';
import { format } from 'date-fns';
import { getGoalCategoryLabel, statusBg, statusLabels } from '../../_constants';
import { getRemainingPeriod } from '@/utils/remaining-period';

interface ICardGoalsProps {
  goal: IGoal;
  percentage: number;
  onEdit: (goal: IGoal) => void;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
  onChangeStatus: (goal: IGoal) => void;
  onAddContribution: (id: string) => void;
}
export const CardGoals = ({
  goal,
  percentage,
  onEdit,
  onDelete,
  onComplete,
  onChangeStatus,
  onAddContribution,
}: ICardGoalsProps) => {
  const [isSeeMoreInfoDetails, setIsSeeMoreInfoDetails] =
    useState<boolean>(false);
  const { selectedGoalId, setSelectedGoalId } = useGoals();

  const handleExpandedInfo = (id: string) => {
    setIsSeeMoreInfoDetails(!isSeeMoreInfoDetails);
    setSelectedGoalId(id);
  };

  const selectedGoal = selectedGoalId === goal.id;
  const isSeeMoreInfo = selectedGoal && isSeeMoreInfoDetails;

  return (
    <div className={s.card__custom__container}>
      <div className={s.card__custom__header}>
        <div className={s.column1}>
          <strong>{goal.title}</strong>

          <div className={s.column1__bottom}>
            <div className={s.category__container}>
              <TargetIcon size={16} />
              <small>
                {getGoalCategoryLabel(goal.category as GoalCategory)}
              </small>
            </div>
            <div className={s.date__container}>
              <CalendarIcon size={16} color="#d5d5d5" />
              <small className={s.date}>
                {format(goal.dateFinal, 'dd/MM/yyyy')}
              </small>
            </div>

            <button
              type="button"
              className={s.status}
              style={{ background: statusBg[goal.status] }}
              onClick={() => onChangeStatus(goal)}
            >
              {statusLabels[goal.status]}
            </button>
          </div>
        </div>

        <div className={s.column2}>
          <span className={s.value}>{formatCurrencyBR(goal.amountSaved)}</span>
          <span> de {formatCurrencyBR(goal.targetValue)}</span>
        </div>
      </div>

      <BarProgress
        title="Progresso"
        percentage={percentage}
        backgroundProgress="#378712"
      />

      {isSeeMoreInfo && (
        <div
          className={`${s.card__infos} ${isSeeMoreInfo ? s.active : s.closed}`}
        >
          <div className={s.row}>
            <small>Faltam</small>
            <span className={s.remaining__amount}>
              {formatCurrencyBR(
                Math.max(goal.targetValue - goal.amountSaved, 0),
              )}
            </span>
          </div>

          <div className={s.row}>
            <small>Contribuição mensal</small>
            <span className={s.monthly__contribution}>
              {formatCurrencyBR(goal.monthlyContribution)}
            </span>
          </div>

          <div className={s.row}>
            <small>Tempo restante</small>
            <span className={s.remaining__period}>
              {getRemainingPeriod(goal.dateFinal) ?? 0}
            </span>
          </div>
        </div>
      )}

      {!isSeeMoreInfo ? (
        <button
          type="button"
          className={s.button__see__more}
          onClick={() => handleExpandedInfo(goal.id)}
        >
          Ver mais
        </button>
      ) : (
        <button
          type="button"
          className={s.button__see__more}
          onClick={() => handleExpandedInfo(goal.id)}
        >
          Ver menos
        </button>
      )}

      {goal.amountSaved < goal.targetValue &&
        goal.amountSaved >= goal.targetValue / 2 &&
        new Date(goal.dateFinal) > new Date() &&
        goal.status !== 'COMPLETED' && (
          <div className={s.card__attention}>
            <TriangleAlertIcon size={20} color="#ff8d28" />
            <span>
              Considere aumentar sua contribuição mensal para atingir a meta no
              prazo.
            </span>
          </div>
        )}

      {goal.status !== 'COMPLETED' ? (
        <div className={s.card__buttons}>
          <button
            type="button"
            className={s.button__finish}
            onClick={() => onComplete(goal.id)}
          >
            <CircleCheckBigIcon size={16} color="#ffffff" />
          </button>
          <button type="button" onClick={() => onEdit(goal)}>
            <SquarePenIcon size={16} color="#a7a7a7" />
          </button>
          <button
            type="button"
            className={s.button__contribution}
            onClick={() => onAddContribution(goal.id)}
          >
            <MoneyIcon size={16} color="#ffffff" />
          </button>
          <button
            type="button"
            className={s.button__delete}
            onClick={() => onDelete(goal.id)}
          >
            <Trash2Icon size={16} color="#ffffff" />
          </button>
        </div>
      ) : (
        <span className={s.finished}>Finalizada</span>
      )}
    </div>
  );
};
