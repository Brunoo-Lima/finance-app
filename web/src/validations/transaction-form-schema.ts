import { parseCurrency } from '@/utils/format-currency';
import { z } from 'zod';

const TransactionTypeEnum = z.enum([
  'DEPOSITO',
  'DESPESA',
  'INVESTIMENTO',
  'TRANSFERENCIA',
]);

const PaymentMethodEnum = z.enum([
  'PIX',
  'DINHEIRO',
  'CREDITO',
  'DEBITO',
  'BOLETO',
  'TRANSFERENCIA',
]);

const TransactionCategory = z.enum([
  'REEMBOLSO',
  'INTERNET',
  'RENDIMENTOS',
  'TRANSFERENCIA',
  'ASSINATURAS',
  'ENERGIA',
  'VIAGENS',
  'DIVIDENDOS',
  'SALARIO',
  'COMISSAO',
  'VENDAS',
  'TRANSPORTE',
  'ALUGUEL',
  'SUPERMERCADO',
  'COMBUSTIVEL',
  'TELEFONE',
  'MORADIA',
  'ALIMENTACAO',
  'FREELANCE',
  'AGUA',
  'SEGUROS',
  'OUTRAS_RECEITAS',
  'EDUCACAO',
  'BONUS',
  'ENTRETENIMENTO',
  'OUTROS',
  'COMPRAS',
  'VESTUARIO',
  'IMPOSTOS',
  'LAZER',
  'INVESTIMENTOS',
  'OUTRAS_DESPESAS',
  'PRESENTES',
  'SAUDE',
]);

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
