import { TransactionType } from '@/@types';

export const transactionTypeList = [
  {
    label: 'Depósito',
    value: TransactionType.DEPOSITO,
  },
  {
    label: 'Despesa',
    value: TransactionType.DESPESA,
  },
  {
    label: 'Investimento',
    value: TransactionType.INVESTIMENTO,
  },
  {
    label: 'Transferência',
    value: TransactionType.TRANSFERENCIA,
  },
];
