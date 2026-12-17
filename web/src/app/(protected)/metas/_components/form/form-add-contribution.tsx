import s from './_form.module.scss';
import * as Input from '@/components/ui/input/input';
import { Modal } from '@/components/shared/modal';
import { ModalBackground } from '@/components/shared/modal-background';
import { Button } from '@/components/ui/button/button';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  addContributionFormSchema,
  IAddContributionFormSchema,
} from '@/validations/goal-form-schema';
import { toast } from 'sonner';
import { useAddGoalContribution } from '@/api';
import { getErrorMessage } from '@/utils/error-get-message';
import { IAddGoalContributionRequest, IGoal } from '@/@types';
import { formatCurrencyInput, parseCurrency } from '@/utils/format-currency';

interface IFormAddContributionProps {
  selectedId: string | null;
  onClose: () => void;
}

export const FormAddContribution = ({
  onClose,
  selectedId,
}: IFormAddContributionProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IAddContributionFormSchema>({
    resolver: zodResolver(addContributionFormSchema),
    defaultValues: {
      amount: '',
    },
    mode: 'onChange',
  });

  const { mutate, isPending } = useAddGoalContribution({
    onSuccess: () => {
      toast.success('Valor atualizado com sucesso!');
      onClose();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleInputValueNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrencyInput(e.target.value);
    e.target.value = formatted;
  };

  const onSubmit: SubmitHandler<IAddContributionFormSchema> = (data) => {
    if (selectedId) {
      const updateAmount: IAddGoalContributionRequest = {
        amount: parseCurrency(data.amount),
      };

      mutate({
        id: selectedId,
        body: updateAmount,
      });
    }
  };

  return (
    <ModalBackground>
      <Modal.Root onClose={onClose} className={s.modal__root}>
        <Modal.Header title="Editar meta financeira" onClose={onClose} />

        <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
          <Modal.Content className={s.modal__content}>
            <Input.Root>
              <Input.Label>Contribuição mensal</Input.Label>
              <Input.FormField
                placeholder="R$ 0,00"
                {...register('amount', {
                  onChange: handleInputValueNumber,
                })}
              />

              <Input.ErrorMessage message={errors.amount?.message} />
            </Input.Root>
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
