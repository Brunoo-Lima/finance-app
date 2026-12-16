import {
  PaymentMethod,
  TransactionCategory as Category,
  TransactionType,
} from '@/@types';
import { parseCurrency } from '@/utils/format-currency';
import { z } from 'zod';

const TransactionTypeEnum = z.enum(TransactionType);

const PaymentMethodEnum = z.enum(PaymentMethod);

const TransactionCategory = z.enum(Category);

export const transactionFormSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  amount: z
    .string('Valor é obrigatório')
    .min(1, 'Informe o valor')
    .refine((v) => parseCurrency(v) > 0, 'O valor deve ser maior que zero'),
  transactionType: TransactionTypeEnum,
  payment: PaymentMethodEnum,
  category: TransactionCategory,
  date: z.date().min(1, 'Data é obrigatória'),
});

export type ITransactionFormSchema = z.infer<typeof transactionFormSchema>;
