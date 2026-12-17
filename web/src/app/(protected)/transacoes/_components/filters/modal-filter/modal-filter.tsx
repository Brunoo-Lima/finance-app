import { TransactionCategory, PaymentMethod } from '@/@types/ITransaction';
import s from './_modal-filter.module.scss';
import { Dropdown } from '@/components/ui/dropdown/dropdown';
import { XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button/button';
import { Modal } from '@/components/shared/modal';
import { transactionCategoryList } from '@/utils/transaction-category-list';
import { paymentList } from '@/utils/payment-list';

interface IModalFilterProps {
  selectedCategory: TransactionCategory | '';
  setSelectedCategory: React.Dispatch<
    React.SetStateAction<TransactionCategory | ''>
  >;
  selectedMethodPayment: PaymentMethod | '';
  setSelectedMethodPayment: React.Dispatch<
    React.SetStateAction<PaymentMethod | ''>
  >;
  onClose: () => void;
  onClear: () => void;
  onConfirm: () => void;
}

export const ModalFilter = ({
  selectedCategory,
  setSelectedCategory,
  selectedMethodPayment,
  setSelectedMethodPayment,
  onClose,
  onClear,
  onConfirm,
}: IModalFilterProps) => {
  return (
    <Modal.Root onClose={onClose} className={s.modal__filter__container}>
      <div className={s.modal__filter__header}>
        <strong>Filtros</strong>
        <button type="button" onClick={onClose}>
          <XIcon size={18} color="#ffffff" />
        </button>
      </div>

      <div className={s.filters__container}>
        <Dropdown
          classNameWrapper={s.dropdown__custom}
          options={[
            { label: 'Todas categorias', value: '' },
            ...transactionCategoryList,
          ]}
          value={selectedCategory}
          onChange={(value) =>
            setSelectedCategory(value as TransactionCategory | '')
          }
          label="Categoria"
          placeholder="Filtrar por categoria"
        />

        <Dropdown
          classNameWrapper={s.dropdown__custom}
          options={[
            {
              value: '',
              label: 'Todos os métodos',
            },
            ...paymentList,
          ]}
          value={selectedMethodPayment}
          onChange={(value) =>
            setSelectedMethodPayment(value as PaymentMethod | '')
          }
          label="Método de pagamento"
          placeholder="Método"
        />
      </div>

      <div className={s.modal__filter__footer}>
        <Button variant="cancel" type="button" onClick={onClear}>
          Limpar
        </Button>

        <Button variant="default" type="button" onClick={onConfirm}>
          Filtrar
        </Button>
      </div>
    </Modal.Root>
  );
};
