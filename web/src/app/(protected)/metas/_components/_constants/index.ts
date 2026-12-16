import { GoalCategory, GoalStatus } from '@/@types';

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

export const getGoalCategoryLabel = (category: GoalCategory): string => {
  const labels: Record<GoalCategory, string> = {
    [GoalCategory.EDUCACAO]: 'Educação',
    [GoalCategory.ENTRETENIMENTO]: 'Entretenimento',
    [GoalCategory.FREELANCE]: 'Freelance',
    [GoalCategory.INVESTIMENTO]: 'Investimento',
    [GoalCategory.LAZER]: 'Lazer',
    [GoalCategory.MORADIA]: 'Moradia',
    [GoalCategory.OUTRO]: 'Outro',
    [GoalCategory.PRESENTE]: 'Presente',
    [GoalCategory.SALARIO]: 'Salário',
    [GoalCategory.SAUDE]: 'Saúde',
    [GoalCategory.SEGURO]: 'Seguro',
    [GoalCategory.SUPERMERCADO]: 'Supermercado',
    [GoalCategory.TRANSPORTE]: 'Transporte',
    [GoalCategory.VESTUARIO]: 'Vestuário',
    [GoalCategory.VIAGEM]: 'Viagem',
  };

  return labels[category] ?? category;
};
