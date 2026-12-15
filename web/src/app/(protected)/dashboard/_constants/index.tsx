import { PaymentMethod, TransactionType } from '@/@types/ITransaction';
import { DebitCardIcon } from '@/components/icons/debit-card-icon';
import { PixIcon } from '@/components/icons/pix-icon';
import {
  BanknoteIcon,
  BarcodeIcon,
  CreditCardIcon,
  LandmarkIcon,
} from 'lucide-react';

interface TransactionIconProps {
  payment: PaymentMethod;
  type: TransactionType;
}

const PAYMENT_ICONS: Partial<Record<PaymentMethod, any>> = {
  [PaymentMethod.CREDITO]: CreditCardIcon,
  [PaymentMethod.PIX]: PixIcon,
  [PaymentMethod.BOLETO]: BarcodeIcon,
  [PaymentMethod.DEBITO]: DebitCardIcon,
  [PaymentMethod.DINHEIRO]: BanknoteIcon,
  [PaymentMethod.TRANSFERENCIA]: LandmarkIcon,
} as const;

const PAYMENT_ICON_SIZES: Partial<Record<PaymentMethod, number>> = {
  [PaymentMethod.PIX]: 24,
  [PaymentMethod.DINHEIRO]: 22,
};

const TRANSACTION_COLORS = {
  [TransactionType.DEPOSITO]: '#60c830',
  [TransactionType.DESPESA]: '#e93030',
  [TransactionType.INVESTIMENTO]: '#d5d5d5',
  [TransactionType.TRANSFERENCIA]: '#d6ac21',
} as const;

export const TransactionIcon = ({ payment, type }: TransactionIconProps) => {
  const IconComponent = PAYMENT_ICONS[payment] || BarcodeIcon;
  const size = PAYMENT_ICON_SIZES[payment] || 20;
  const color = TRANSACTION_COLORS[type] || '#d5d5d5';

  return <IconComponent size={size} color={color} />;
};
