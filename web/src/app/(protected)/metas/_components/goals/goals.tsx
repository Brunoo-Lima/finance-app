'use client';

import s from './_goals.module.scss';
import { CardGoals } from './card-goals/card-goals';
import { useModalState } from '@/hooks/use-modal-state';
import { useGoals } from '@/hooks/use-goals';
import { GoalStatus, IGoal } from '@/@types/IGoal';
import dynamic from 'next/dynamic';
import { StatsCards } from './stats-cards/stats-cards';
import { useDeleteGoal, useGetGoals, useUpdateGoalStatus } from '@/api';
import { usePagination } from '@/hooks/use-pagination';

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

const FormAddContribution = dynamic(
  () =>
    import('../form/form-add-contribution').then(
      (mod) => mod.FormAddContribution,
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

export type IModalType =
  | 'update'
  | 'delete'
  | 'complete'
  | 'status'
  | 'contribution';

export const Goals = () => {
  const { selectedGoal, setSelectedGoal, setSelectedGoalId, selectedGoalId } =
    useGoals();
  const { handlePageChange, page } = usePagination();

  const statusMutation = useUpdateGoalStatus();
  const deleteMutation = useDeleteGoal();
  const { data } = useGetGoals({ size: 7, page });
  const allGoals = data?.list ?? [];

  const { activeModal, setActiveModal, handleOpenActiveSheet } = useModalState<
    IModalType,
    string
  >();

  const handleEditGoal = (goal: IGoal) => {
    setSelectedGoal(goal);
    handleOpenActiveSheet('update');
  };

  const handleChangeStatus = (goal: IGoal) => {
    setSelectedGoal(goal);
    handleOpenActiveSheet('status');
  };

  const handleAddContribution = (id: string) => {
    setSelectedGoalId(id);
    handleOpenActiveSheet('contribution');
  };

  const handleOpenConfirmDialogDelete = (id: string) => {
    setSelectedGoalId(id);
    handleOpenActiveSheet('delete');
  };

  const handleOpenConfirmDialogComplete = (id: string) => {
    setSelectedGoalId(id);
    handleOpenActiveSheet('complete');
  };

  const deleteGoal = (id: string) => deleteMutation.mutateAsync(id);

  const handleDelete = () => {
    if (selectedGoalId) deleteGoal(selectedGoalId);
    setActiveModal(null);
  };

  const completeGoal = (id: string) =>
    statusMutation.mutateAsync({ id, body: { status: GoalStatus.COMPLETED } });

  const handleComplete = () => {
    if (selectedGoalId) {
      completeGoal(selectedGoalId);
    }

    setActiveModal(null);
  };

  const isEmpty = allGoals.length === 0;

  return (
    <>
      <StatsCards allGoals={allGoals} />

      <div className={s.goals__container}>
        <div className={s.goals__list}>
          <h2>Metas</h2>

          <>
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
                  onAddContribution={handleAddContribution}
                />
              );
            })}

            {/* {!isEmptyListGoals && (
              <Pagination
                currentPage={page + 1}
                totalPages={data?.totalPages}
                onPageChange={handlePageChange}
                marginLeft="auto"
              />
            )} */}
          </>

          {isEmpty && (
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
        />
      )}

      {activeModal === 'status' && (
        <FormUpdateGoalStatus
          selected={selectedGoal}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'contribution' && (
        <FormAddContribution
          selectedId={selectedGoalId}
          onClose={() => setActiveModal(null)}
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
