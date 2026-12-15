import { GoalStatus } from '@/@types';

export const statusLabels: Record<GoalStatus, string> = {
  [GoalStatus.COMPLETED]: 'Concluída',
  [GoalStatus.CANCELLED]: 'Cancelada',
  [GoalStatus.IN_PROGRESS]: 'Em andamento',
  [GoalStatus.PENDING]: 'Pendente',
};

export const statusBg: Record<GoalStatus, string> = {
  [GoalStatus.COMPLETED]: '#60c830',
  [GoalStatus.CANCELLED]: '#e93030',
  [GoalStatus.IN_PROGRESS]: '#d5d5d5',
  [GoalStatus.PENDING]: '#d6ac21',
};
