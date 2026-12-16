import { ITransaction, TransactionType } from '@/@types/ITransaction';
import { formatCurrencyBR } from '@/utils/format-currency';
import s from './_card-transaction.module.scss';
import { TransactionIcon } from '../../../_constants';
import { format } from 'date-fns';

interface ICardTransactionProps {
  transaction: ITransaction;
}

export const CardTransaction = ({ transaction }: ICardTransactionProps) => {
  const getAmountPrefix = (transaction: ITransaction) => {
    switch (transaction.type) {
      case TransactionType.DEPOSITO:
        return '+';
      case TransactionType.DESPESA:
      case TransactionType.INVESTIMENTO:
        return '-';
      default:
        return '';
    }
  };

  return (
    <div className={s.card__container}>
      <div className={s.infos}>
        <div className={s.badge}>
          <TransactionIcon
            payment={transaction.payment}
            type={transaction.type}
          />
        </div>

        <div className={s.info__data}>
          <p>{transaction.title}</p>
          <span>{format(transaction.date, 'dd/MM/yyyy')}</span>
        </div>
      </div>

      <p
        className={
          transaction.type === TransactionType.DEPOSITO
            ? s.entry
            : transaction.type === TransactionType.DESPESA
              ? s.expense
              : s.investment
        }
      >
        {getAmountPrefix(transaction)}
        {formatCurrencyBR(transaction.amount)}
      </p>
    </div>
  );
};
