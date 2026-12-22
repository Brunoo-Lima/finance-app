import { GoalCategory, GoalStatus } from '@/@types';

export const statusLabels: Record<GoalStatus, string> = {
  [GoalStatus.COMPLETED]: 'Concluída',
  [GoalStatus.CANCELLED]: 'Cancelada',
  [GoalStatus.IN_PROGRESS]: 'Em andamento',
};

export const statusBg: Record<GoalStatus, string> = {
  [GoalStatus.COMPLETED]: '#60c830',
  [GoalStatus.CANCELLED]: '#e93030',
  [GoalStatus.IN_PROGRESS]: '#d5d5d5',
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

export const GOAL_STATUS_MESSAGES = {
  ON_TRACK: 'Sua meta está no caminho certo. Continue assim!',
  AT_RISK: 'Atenção! Seu progresso está abaixo do esperado.',
  CRITICAL: 'Sua meta está em situação crítica. Revise suas contribuições.',
  OVERDUE: 'O prazo terminou e sua meta ainda não foi concluída.',
};
