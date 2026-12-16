import { GoalCategory } from '@/@types';
import { parseCurrency } from '@/utils/format-currency';
import { z } from 'zod';

const GoalCategoryEnum = z.enum(GoalCategory);

const GoalStatusEnum = z.enum([
  'COMPLETED',
  'CANCELLED',
  'IN_PROGRESS',
  'PENDING',
]);

export const createGoalFormSchema = z.object({
  title: z.string().min(1, 'Nome é obrigatório'),
  category: GoalCategoryEnum,
  targetValue: z
    .string()
    .min(1, 'Valor alvo é obrigatório')
    .refine((v) => parseCurrency(v) > 0, 'O valor deve ser maior que zero'),
  monthlyContribution: z
    .string()
    .min(1, 'Contribuição mensal é obrigatória')
    .refine((v) => parseCurrency(v) > 0, 'O valor deve ser maior que zero'),
  amountSaved: z.string(),
  status: GoalStatusEnum,
  dateFinal: z.date().min(1, 'Prazo é obrigatório'),
});

export type ICreateGoalFormSchema = z.infer<typeof createGoalFormSchema>;

export const updateGoalFormSchema = z.object({
  title: z.string().min(1, 'Nome é obrigatório').optional(),
  category: GoalCategoryEnum.optional(),
  targetValue: z
    .string()
    .refine((v) => parseCurrency(v) > 0, 'O valor deve ser maior que zero')
    .optional(),
  monthlyContribution: z
    .string()
    .refine((v) => parseCurrency(v) > 0, 'O valor deve ser maior que zero')
    .optional(),
  dateFinal: z.date().optional(),
});

export type IUpdateGoalFormSchema = z.infer<typeof updateGoalFormSchema>;

export const updateGoalStatusFormSchema = z.object({
  status: GoalStatusEnum,
});

export type IUpdateGoalStatusFormSchema = z.infer<
  typeof updateGoalStatusFormSchema
>;

export const addContributionFormSchema = z.object({
  amount: z
    .string()
    .min(1, 'Valor é obrigatório')
    .refine((v) => parseCurrency(v) > 0, 'O valor deve ser maior que zero'),
});

export type IAddContributionFormSchema = z.infer<
  typeof addContributionFormSchema
>;
