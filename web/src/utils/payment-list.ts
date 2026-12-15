import { PaymentMethod } from '@/@types';

export const paymentList = [
  {
    label: 'Dinheiro',
    value: PaymentMethod.DINHEIRO,
  },
  {
    label: 'Pix',
    value: PaymentMethod.PIX,
  },
  {
    label: 'Cartão de Crédito',
    value: PaymentMethod.CREDITO,
  },
  {
    label: 'Cartão de Débito',
    value: PaymentMethod.DEBITO,
  },
  {
    label: 'Boleto',
    value: PaymentMethod.BOLETO,
  },
  {
    label: 'Transferência bancária',
    value: PaymentMethod.TRANSFERENCIA,
  },
];
