import { Controller, useForm } from 'react-hook-form';
import {
  TransactionCategory,
  PaymentMethod,
  TransactionType,
  IUpdateTransactionRequest,
  ITransaction,
} from '@/@types/ITransaction';
import s from './_form.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ITransactionFormSchema,
  transactionFormSchema,
} from '@/validations/transaction-form-schema';
import * as Input from '@/components/ui/input/input';
import { ModalBackground } from '@/components/shared/modal-background';
import { Modal } from '@/components/shared/modal';
import { Button } from '@/components/ui/button/button';
import { Dropdown } from '@/components/ui/dropdown/dropdown';

import { formatCurrencyInput, parseCurrency } from '@/utils/format-currency';
import { toast } from 'sonner';
import { transactionCategoryList } from '@/utils/transaction-category-list';
import { transactionTypeList } from '@/utils/transaction-type-list';
import { paymentList } from '@/utils/payment-list';
import { DatePicker } from '@/components/ui/date-picker/date-picker';
import { getErrorMessage } from '@/utils/error-get-message';
import {
  createEventKey,
  useCreateTransaction,
  useUpdateTransaction,
} from '@/api';
import { useRef } from 'react';
import { parse } from 'date-fns';

interface IFormUpsertTransactionProps {
  selected: ITransaction | null;
  onClose: () => void;
}

export const FormUpsertTransaction = ({
  selected,
  onClose,
}: IFormUpsertTransactionProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ITransactionFormSchema>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      title: selected ? selected.title : '',
      amount: selected ? selected.amount.toString() : '',
      category: selected
        ? selected.category
        : ('ALIMENTACAO' as TransactionCategory),
      transactionType: selected
        ? selected.type
        : ('DEPOSITO' as TransactionType),
      payment: selected ? selected.payment : ('PIX' as PaymentMethod),
      date: selected
        ? parse(selected.date.slice(0, 10), 'yyyy-MM-dd', new Date())
        : new Date(),
    },
    mode: 'onChange',
  });

  const eventKey = useRef(createEventKey());
  const createMutation = useCreateTransaction({
    onSuccess: () => {
      toast.success('Transação criada com sucesso!');
      onClose();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const updateMutation = useUpdateTransaction({
    onSuccess: () => {
      toast.success('Transação atualizada com sucesso!');
      onClose();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleInputValueNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrencyInput(e.target.value);
    e.target.value = formatted;
  };

  const onSubmit = (data: ITransactionFormSchema) => {
    if (selected) {
      const updatedTransaction: IUpdateTransactionRequest = {
        title: data.title,
        amount: parseCurrency(data.amount),
        type: TransactionType[data.transactionType],
        category: TransactionCategory[data.category],
        payment: PaymentMethod[data.payment],
        date: data.date.toISOString(),
      };

      updateMutation.mutate({
        id: selected.id,
        body: updatedTransaction,
      });
    } else {
      createMutation.mutate({
        title: data.title,
        amount: parseCurrency(data.amount),
        type: TransactionType[data.transactionType],
        category: TransactionCategory[data.category],
        payment: PaymentMethod[data.payment],
        date: data.date.toISOString(),
        eventKey: eventKey.current,
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <ModalBackground>
      <Modal.Root className={s.modal__root__custom} onClose={onClose}>
        <Modal.Header
          title={`${selected ? 'Atualizar ' : 'Nova '} transação`}
          onClose={onClose}
        />

        <form onSubmit={handleSubmit(onSubmit)} className={s.form}>
          <Modal.Content className={s.modal__content}>
            <Input.Root>
              <Input.Label>Título</Input.Label>
              <Input.FormField
                placeholder="Digite o titulo"
                {...register('title')}
              />
              <Input.ErrorMessage message={errors.title?.message} />
            </Input.Root>

            <Input.Root>
              <Input.Label>Valor</Input.Label>
              <Input.FormField
                placeholder="Digite o valor"
                {...register('amount', {
                  onChange: handleInputValueNumber,
                })}
              />
              <Input.ErrorMessage message={errors.amount?.message} />
            </Input.Root>

            <div>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <Dropdown
                    label="Categoria"
                    {...field}
                    options={transactionCategoryList}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Selecione"
                  />
                )}
              />
              {errors.category && (
                <small className={s.error__message}>
                  {errors.category.message}
                </small>
              )}
            </div>

            <div>
              <Controller
                control={control}
                name="transactionType"
                render={({ field }) => (
                  <Dropdown
                    label="Tipo da transação"
                    {...field}
                    options={transactionTypeList}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Selecione"
                  />
                )}
              />
              {errors.transactionType && (
                <small className={s.error__message}>
                  {errors.transactionType.message}
                </small>
              )}
            </div>

            <div>
              <Controller
                control={control}
                name="payment"
                render={({ field }) => (
                  <Dropdown
                    label="Método de pagamento"
                    {...field}
                    options={paymentList}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Selecione"
                  />
                )}
              />
              {errors.payment && (
                <small className={s.error__message}>
                  {errors.payment.message}
                </small>
              )}
            </div>

            <Controller
              control={control}
              name="date"
              render={({ field }) => (
                <DatePicker
                  label="Data"
                  {...field}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Selecione uma data"
                />
              )}
            />
          </Modal.Content>

          <Modal.Footer className={s.modal__footer}>
            <Button variant="cancel" type="button" onClick={onClose}>
              Cancelar
            </Button>

            <Button variant="default" type="submit" disabled={isPending}>
              {isPending ? 'Salvando...' : 'Salvar'}
            </Button>
          </Modal.Footer>
        </form>
      </Modal.Root>
    </ModalBackground>
  );
};
