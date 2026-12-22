export enum GoalCategory {
  SUPERMERCADO = 'SUPERMERCADO',
  TRANSPORTE = 'TRANSPORTE',
  MORADIA = 'MORADIA',
  SAUDE = 'SAUDE',
  EDUCACAO = 'EDUCACAO',
  LAZER = 'LAZER',
  ENTRETENIMENTO = 'ENTRETENIMENTO',
  VESTUARIO = 'VESTUARIO',
  VIAGEM = 'VIAGEM',
  SEGURO = 'SEGURO',
  INVESTIMENTO = 'INVESTIMENTO',
  SALARIO = 'SALARIO',
  FREELANCE = 'FREELANCE',
  PRESENTE = 'PRESENTE',
  OUTRO = 'OUTRO',
}

export enum GoalStatus {
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  IN_PROGRESS = 'IN_PROGRESS',
}

export enum GoalHealth {
  ON_TRACK = 'ON_TRACK',
  AT_RISK = 'AT_RISK',
  CRITICAL = 'CRITICAL',
  OVERDUE = 'OVERDUE', //prazo passou e a meta não foi concluída
}

export interface IGoal {
  id: string;
  title: string;
  category: GoalCategory;
  targetValue: number;
  amountSaved: number;
  health?: GoalHealth;
  monthlyContribution: number;
  status: GoalStatus;
  dateFinal: string;
  createdAt: string;
}

export interface ICreateGoalRequest {
  title: string;
  targetValue: number;
  amountSaved?: number;
  monthlyContribution: number;
  category: GoalCategory;
  status?: GoalStatus;
  dateFinal: string;
  eventKey?: string;
}

export interface IUpdateGoalRequest {
  title?: string;
  targetValue?: number;
  monthlyContribution?: number;
  category?: GoalCategory;
  dateFinal?: string;
}

export interface IUpdateGoalStatusRequest {
  status: GoalStatus;
}

export interface IAddGoalContributionRequest {
  amount: number;
}
