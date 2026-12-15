'use client';

import s from './_goals.module.scss';
import { BarProgress } from '@/components/ui/bar-progress/bar-progress';
import { CardGoals } from './card-goals/card-goals';
import { useModalState } from '@/hooks/use-modal-state';
import { useGoals } from '@/hooks/use-goals';
import { formatCurrencyBR } from '@/utils/format-currency';
import { IGoal } from '@/@types/IGoal';
import dynamic from 'next/dynamic';
import { memo, useMemo } from 'react';

const FormUpdateGoal = dynamic(
  () => import('../form/form-update-goal').then((mod) => mod.FormUpdateGoal),
  { loading: () => null },
);

const FormUpdateGoalStatus = dynamic(
  () =>
    import('../form/form-update-goal-status').then(
      (mod) => mod.FormUpdateGoalStatus,
    ),
  { loading: () => null },
);

const DialogDelete = dynamic(
  () => import('./dialogs/dialog-delete').then((mod) => mod.DialogDelete),
  { loading: () => null },
);

const DialogComplete = dynamic(
  () => import('./dialogs/dialog-complete').then((mod) => mod.DialogComplete),
  { loading: () => null },
);

const MemoizedBarProgress = memo(BarProgress);

export type IModalType = 'update' | 'delete' | 'complete' | 'status';
export type IActionType = 'update' | 'delete' | 'complete' | 'status';

export const Goals = () => {
  const {
    selectedGoal,
    setSelectedGoal,
    setSelectedGoalId,
    allGoals,
    totalAchieved,
    totalOverall,
    selectedGoalId,
    completeGoal,
  } = useGoals();
  const { activeModal, setActiveModal, handleOpenActiveSheet } = useModalState<
    IModalType,
    IActionType
  >();

  const overallPercentage = useMemo(
    () => Math.round((totalAchieved / totalOverall) * 100) || 0,
    [totalAchieved, totalOverall],
  );

  const handleEditGoal = (goal: IGoal) => {
    setSelectedGoal(goal);
    handleOpenActiveSheet('update', 'update');
  };

  const handleChangeStatus = (goal: IGoal) => {
    setSelectedGoal(goal);
    handleOpenActiveSheet('status', 'status');
  };

  const handleSave = () => {
    setActiveModal(null);
  };

  const handleOpenConfirmDialogDelete = (id: string) => {
    setSelectedGoalId(id);
    handleOpenActiveSheet('delete', 'delete');
  };

  const handleOpenConfirmDialogComplete = (id: string) => {
    setSelectedGoalId(id);
    handleOpenActiveSheet('complete', 'complete');
  };

  const handleDelete = () => {
    // if (selectedGoalId) deleteGoal(selectedGoalId);
    setActiveModal(null);
  };

  const handleComplete = () => {
    if (selectedGoalId) {
      completeGoal(selectedGoalId);
    }

    setActiveModal(null);
  };

  const isEmptyListGoals = allGoals.length === 0;

  return (
    <>
      <div className={s.goals__container}>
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

        <div className={s.goals__list}>
          <h2>Metas</h2>

          {allGoals.map((goal) => {
            const percentage =
              Math.round((goal.amountSaved / goal.targetValue) * 100) || 0;

            return (
              <CardGoals
                key={goal.id}
                goal={goal}
                percentage={percentage}
                onEdit={handleEditGoal}
                onDelete={handleOpenConfirmDialogDelete}
                onComplete={handleOpenConfirmDialogComplete}
                onChangeStatus={handleChangeStatus}
              />
            );
          })}

          {isEmptyListGoals && (
            <p style={{ color: '#d5d5d5' }}>
              Você ainda não possui metas cadastradas.
            </p>
          )}
        </div>
      </div>

      {activeModal === 'update' && (
        <FormUpdateGoal
          selected={selectedGoal}
          onClose={() => setActiveModal(null)}
          onSave={handleSave}
        />
      )}

      {activeModal === 'status' && (
        <FormUpdateGoalStatus
          selected={selectedGoal}
          onClose={() => setActiveModal(null)}
          onSave={handleSave}
        />
      )}

      {activeModal === 'delete' && (
        <DialogDelete
          onConfirm={handleDelete}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'complete' && (
        <DialogComplete
          onConfirm={handleComplete}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
};
