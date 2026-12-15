import {
  TransactionCategory,
  PaymentMethod,
  TransactionType,
} from '@/@types/ITransaction';

export const getTransactionType = (type: TransactionType): string => {
  const labels: Record<TransactionType, string> = {
    [TransactionType.DESPESA]: 'Despesa',
    [TransactionType.INVESTIMENTO]: 'Investimento',
    [TransactionType.DEPOSITO]: 'Depósito',
    [TransactionType.TRANSFERENCIA]: 'Transferência',
  };

  return labels[type] ?? type;
};

export const getTransactionTypeClass = (type: TransactionType): string => {
  const classMap: Record<TransactionType, string> = {
    [TransactionType.DESPESA]: 'expense',
    [TransactionType.INVESTIMENTO]: 'investment',
    [TransactionType.DEPOSITO]: 'deposit',
    [TransactionType.TRANSFERENCIA]: 'transfer',
  };

  return classMap[type] ?? '';
};

export const getCategoryLabel = (category: TransactionCategory): string => {
  const labels: Record<TransactionCategory, string> = {
    [TransactionCategory.REEMBOLSO]: 'Reembolso',
    [TransactionCategory.INTERNET]: 'Internet',
    [TransactionCategory.RENDIMENTOS]: 'Rendimentos',
    [TransactionCategory.TRANSFERENCIA]: 'Transferência',
    [TransactionCategory.ASSINATURAS]: 'Assinaturas',
    [TransactionCategory.ENERGIA]: 'Energia',
    [TransactionCategory.VIAGENS]: 'Viagens',
    [TransactionCategory.DIVIDENDOS]: 'Dividendos',
    [TransactionCategory.SALARIO]: 'Salário',
    [TransactionCategory.COMISSAO]: 'Comissão',
    [TransactionCategory.VENDAS]: 'Vendas',
    [TransactionCategory.TRANSPORTE]: 'Transporte',
    [TransactionCategory.ALUGUEL]: 'Aluguel',
    [TransactionCategory.SUPERMERCADO]: 'Supermercado',
    [TransactionCategory.COMBUSTIVEL]: 'Combustível',
    [TransactionCategory.TELEFONE]: 'Telefone',
    [TransactionCategory.MORADIA]: 'Moradia',
    [TransactionCategory.ALIMENTACAO]: 'Alimentação',
    [TransactionCategory.FREELANCE]: 'Freelance',
    [TransactionCategory.AGUA]: 'Água',
    [TransactionCategory.SEGUROS]: 'Seguros',
    [TransactionCategory.OUTRAS_RECEITAS]: 'Outras receitas',
    [TransactionCategory.EDUCACAO]: 'Educação',
    [TransactionCategory.BONUS]: 'Bônus',
    [TransactionCategory.ENTRETENIMENTO]: 'Entretenimento',
    [TransactionCategory.OUTROS]: 'Outros',
    [TransactionCategory.COMPRAS]: 'Compras',
    [TransactionCategory.VESTUARIO]: 'Vestuário',
    [TransactionCategory.IMPOSTOS]: 'Impostos',
    [TransactionCategory.LAZER]: 'Lazer',
    [TransactionCategory.INVESTIMENTOS]: 'Investimentos',
    [TransactionCategory.OUTRAS_DESPESAS]: 'Outras despesas',
    [TransactionCategory.PRESENTES]: 'Presentes',
    [TransactionCategory.SAUDE]: 'Saúde',
  };

  return labels[category] ?? category;
};

export function getPaymentLabel(payment: PaymentMethod): string {
  const labels: Record<PaymentMethod, string> = {
    [PaymentMethod.PIX]: 'Pix',
    [PaymentMethod.DINHEIRO]: 'Dinheiro',
    [PaymentMethod.CREDITO]: 'Cartão de crédito',
    [PaymentMethod.DEBITO]: 'Cartão de débito',
    [PaymentMethod.BOLETO]: 'Boleto',
    [PaymentMethod.TRANSFERENCIA]: 'Transferência bancária',
  };

  return labels[payment] ?? payment;
}
