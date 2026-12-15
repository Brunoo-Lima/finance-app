import s from './_form.module.scss';
import { Modal } from '@/components/ui/modal';
import { ModalBackground } from '@/components/ui/modal-background';
import { Button } from '@/components/ui/button/button';
import * as Input from '@/components/ui/input/input';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createGoalFormSchema,
  ICreateGoalFormSchema,
} from '@/validations/goal-form-schema';
import { toast } from 'sonner';
import { Dropdown } from '@/components/ui/dropdown/dropdown';
import { formatCurrencyInput, parseCurrency } from '@/utils/format-currency';
import { DatePicker } from '@/components/ui/date-picker/date-picker';
import { createEventKey, useCreateGoal } from '@/api';
import { getErrorMessage } from '@/utils/error-get-message';
import { GoalCategory, GoalStatus } from '@/@types';
import { useRef } from 'react';
import { goalCategoryList } from '@/utils/goal-category-list';

interface IFormCreateGoalProps {
  onClose: () => void;
  onSave: () => void;
}

export const FormCreateGoal = ({ onClose, onSave }: IFormCreateGoalProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ICreateGoalFormSchema>({
    resolver: zodResolver(createGoalFormSchema),
    defaultValues: {
      title: '',
      category: 'EDUCACAO' as GoalCategory,
      monthlyContribution: '',
      amountSaved: '',
      targetValue: '',
      status: 'IN_PROGRESS',
      dateFinal: new Date(),
    },
    mode: 'onChange',
  });

  const eventKey = useRef(createEventKey());
  const { mutate, isPending } = useCreateGoal({
    onSuccess: () => {
      toast.success('Meta criada');
      onSave();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleInputValueNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrencyInput(e.target.value);
    e.target.value = formatted;
  };

  const onSubmit: SubmitHandler<ICreateGoalFormSchema> = (data) => {
    mutate({
      title: data.title,
      targetValue: parseCurrency(data.targetValue),
      amountSaved: parseCurrency(data.amountSaved),
      monthlyContribution: parseCurrency(data.monthlyContribution),
      category: data.category,
      dateFinal: data.dateFinal.toISOString(),
      status: data.status as GoalStatus,
      eventKey: eventKey.current,
    });
  };

  return (
    <ModalBackground>
      <Modal.Root onClose={onClose} className={s.modal__root}>
        <Modal.Header title="Criar meta financeira" onClose={onClose} />

        <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
          <Modal.Content className={s.modal__content}>
            <Input.Root>
              <Input.Label>Nome da meta</Input.Label>
              <Input.FormField
                type="text"
                placeholder="Digite o nome da meta"
                {...register('title')}
              />

              <Input.ErrorMessage message={errors?.title?.message} />
            </Input.Root>

            <Input.Root>
              <Input.Label>Valor alvo</Input.Label>
              <Input.FormField
                placeholder="R$ 0,00"
                {...register('targetValue', {
                  onChange: handleInputValueNumber,
                })}
              />

              <Input.ErrorMessage message={errors.targetValue?.message} />
              {/* {valueTotalWatch === '0,00' && (
                <small className={s.input__error}>
                  O valor alvo precisa ser maior que zero.
                </small>
              )} */}
            </Input.Root>

            <Input.Root>
              <Input.Label>Valor já economizado (opcional)</Input.Label>
              <Input.FormField
                placeholder="R$ 0,00"
                {...register('amountSaved', {
                  onChange: handleInputValueNumber,
                })}
              />

              <Input.ErrorMessage message={errors.amountSaved?.message} />
            </Input.Root>

            <Input.Root>
              <Input.Label>Contribuição mensal</Input.Label>
              <Input.FormField
                placeholder="R$ 0,00"
                {...register('monthlyContribution', {
                  onChange: handleInputValueNumber,
                })}
              />

              <Input.ErrorMessage
                message={errors.monthlyContribution?.message}
              />
            </Input.Root>

            <Controller
              control={control}
              name="dateFinal"
              render={({ field }) => (
                <DatePicker
                  label="Data final"
                  {...field}
                  value={field.value as Date | undefined}
                  onChange={field.onChange}
                  placeholder="Selecione uma data"
                />
              )}
            />

            <div>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <Dropdown
                    label="Categoria"
                    {...field}
                    options={goalCategoryList}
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
                name="status"
                render={({ field }) => (
                  <Dropdown
                    label="Status"
                    {...field}
                    options={[
                      {
                        label: 'Completo',
                        value: 'COMPLETED',
                      },
                      {
                        label: 'Cancelada',
                        value: 'CANCELLED',
                      },
                      {
                        label: 'Em progresso',
                        value: 'IN_PROGRESS',
                      },
                      {
                        label: 'Pendente',
                        value: 'PENDING',
                      },
                    ]}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Selecione"
                  />
                )}
              />
              {errors.status && (
                <small className={s.error__message}>
                  {errors.status.message}
                </small>
              )}
            </div>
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
