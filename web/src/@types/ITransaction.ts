export enum TransactionType {
  DEPOSITO = 'DEPOSITO',
  DESPESA = 'DESPESA',
  INVESTIMENTO = 'INVESTIMENTO',
  TRANSFERENCIA = 'TRANSFERENCIA',
}

export enum TransactionCategory {
  REEMBOLSO = 'REEMBOLSO',
  INTERNET = 'INTERNET',
  RENDIMENTOS = 'RENDIMENTOS',
  TRANSFERENCIA = 'TRANSFERENCIA',
  ASSINATURAS = 'ASSINATURAS',
  ENERGIA = 'ENERGIA',
  VIAGENS = 'VIAGENS',
  DIVIDENDOS = 'DIVIDENDOS',
  SALARIO = 'SALARIO',
  COMISSAO = 'COMISSAO',
  VENDAS = 'VENDAS',
  TRANSPORTE = 'TRANSPORTE',
  ALUGUEL = 'ALUGUEL',
  SUPERMERCADO = 'SUPERMERCADO',
  COMBUSTIVEL = 'COMBUSTIVEL',
  TELEFONE = 'TELEFONE',
  MORADIA = 'MORADIA',
  ALIMENTACAO = 'ALIMENTACAO',
  FREELANCE = 'FREELANCE',
  AGUA = 'AGUA',
  SEGUROS = 'SEGUROS',
  OUTRAS_RECEITAS = 'OUTRAS_RECEITAS',
  EDUCACAO = 'EDUCACAO',
  BONUS = 'BONUS',
  ENTRETENIMENTO = 'ENTRETENIMENTO',
  OUTROS = 'OUTROS',
  COMPRAS = 'COMPRAS',
  VESTUARIO = 'VESTUARIO',
  IMPOSTOS = 'IMPOSTOS',
  LAZER = 'LAZER',
  INVESTIMENTOS = 'INVESTIMENTOS',
  OUTRAS_DESPESAS = 'OUTRAS_DESPESAS',
  PRESENTES = 'PRESENTES',
  SAUDE = 'SAUDE',
}

export enum PaymentMethod {
  PIX = 'PIX',
  DINHEIRO = 'DINHEIRO',
  CREDITO = 'CREDITO',
  DEBITO = 'DEBITO',
  BOLETO = 'BOLETO',
  TRANSFERENCIA = 'TRANSFERENCIA',
}

export interface ITransaction {
  id: string;
  title: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  payment: PaymentMethod;
  date: string;
}

export interface ICreateTransactionRequest {
  title: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  payment: PaymentMethod;
  date: string;
  eventKey?: string;
}

export interface IUpdateTransactionRequest {
  title?: string;
  amount?: number;
  category?: TransactionCategory;
  type?: TransactionType;
  payment?: PaymentMethod;
  date?: string;
}
