import { GoalStatus, IGoal } from '@/@types';

export function shouldAlertGoal(goal: IGoal): boolean {
  if (
    goal.status === GoalStatus.COMPLETED ||
    goal.status === GoalStatus.CANCELLED
  ) {
    return false;
  }

  const today = new Date();
  const startDate = new Date(goal.createdAt);
  const finalDate = new Date(goal.dateFinal);

  if (today >= finalDate || today < startDate) return false;

  const totalDuration = finalDate.getTime() - startDate.getTime();

  const elapsedDuration = today.getTime() - startDate.getTime();

  const expectedProgress = elapsedDuration / totalDuration;

  const actualProgress = goal.amountSaved / goal.targetValue;

  return actualProgress < expectedProgress;
}
