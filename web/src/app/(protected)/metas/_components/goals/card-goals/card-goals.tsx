'use client';

import { BarProgress } from '@/components/ui/bar-progress/bar-progress';
import { TargetIcon } from '@phosphor-icons/react/dist/ssr';
import s from './_card-goals.module.scss';
import { IGoal } from '@/@types/IGoal';
import { formatCurrencyBR } from '@/utils/format-currency';
import {
  CalendarIcon,
  CircleCheckBigIcon,
  SquarePenIcon,
  Trash2Icon,
} from 'lucide-react';
import { useState } from 'react';
import { useGoals } from '@/hooks/use-goals';
import { getCategoryLabel } from '@/app/(protected)/transacoes/_constants';
import { format } from 'date-fns';
import { statusBg, statusLabels } from '../../_constants';
import { getRemainingPeriod } from '@/utils/remaining-period';

interface ICardGoalsProps {
  goal: IGoal;
  percentage: number;
  onEdit: (goal: IGoal) => void;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
  onChangeStatus: (goal: IGoal) => void;
}
export const CardGoals = ({
  goal,
  percentage,
  onEdit,
  onDelete,
  onComplete,
  onChangeStatus,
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
              <small>{getCategoryLabel(goal.category as never)}</small>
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
              {getRemainingPeriod(goal.dateFinal) ?? 0} meses
            </span>
          </div>
        </div>
      )}

      {!isSeeMoreInfo && (
        <button
          type="button"
          className={s.button__see__more}
          onClick={() => handleExpandedInfo(goal.id)}
        >
          Ver mais
        </button>
      )}

      {/* <div className={s.card__attention}>
        <TriangleAlertIcon size={20} color="#ff8d28" />
        <span>
          Considere aumentar sua contribuição mensal para atingir a meta no
          prazo.
        </span>
      </div> */}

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
