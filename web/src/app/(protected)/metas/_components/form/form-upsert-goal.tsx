import s from './_form.module.scss';
import { Modal } from '@/components/shared/modal';
import { ModalBackground } from '@/components/shared/modal-background';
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
import {
  formatCurrencyBR,
  formatCurrencyInput,
  parseCurrency,
} from '@/utils/format-currency';
import { DatePicker } from '@/components/ui/date-picker/date-picker';
import { createEventKey, useCreateGoal, useUpdateGoal } from '@/api';
import { getErrorMessage } from '@/utils/error-get-message';
import { GoalCategory, GoalStatus, IGoal, IUpdateGoalRequest } from '@/@types';
import { useRef } from 'react';
import { goalCategoryList } from '@/utils/goal-category-list';
import { parse } from 'date-fns';

interface IFormUpsertGoalProps {
  selected: IGoal | null;
  onClose: () => void;
}

export const FormUpsertGoal = ({ onClose, selected }: IFormUpsertGoalProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ICreateGoalFormSchema>({
    resolver: zodResolver(createGoalFormSchema),
    defaultValues: {
      title: selected ? selected.title : '',
      category: selected ? selected.category : ('EDUCACAO' as GoalCategory),
      monthlyContribution: selected
        ? formatCurrencyBR(selected?.monthlyContribution as number)
        : '',
      amountSaved: selected
        ? formatCurrencyBR(selected?.amountSaved as number)
        : '',
      targetValue: selected
        ? formatCurrencyBR(selected?.targetValue as number)
        : '',
      status: selected ? selected.status : ('IN_PROGRESS' as GoalStatus),
      dateFinal: selected
        ? parse(selected.dateFinal.slice(0, 10), 'yyyy-MM-dd', new Date())
        : new Date(),
    },
    mode: 'onChange',
  });

  const eventKey = useRef(createEventKey());
  const createMutation = useCreateGoal({
    onSuccess: () => {
      toast.success('Meta criada com sucesso!');
      onClose();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
  const updateMutation = useUpdateGoal({
    onSuccess: () => {
      toast.success('Meta atualizada com sucesso!');
      onClose();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleInputValueNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrencyInput(e.target.value);
    e.target.value = formatted;
  };

  const onSubmit: SubmitHandler<ICreateGoalFormSchema> = (data) => {
    if (selected) {
      const updatedData: IUpdateGoalRequest = {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.targetValue !== undefined && {
          targetValue: parseCurrency(data.targetValue),
        }),
        ...(data.monthlyContribution !== undefined && {
          monthlyContribution: parseCurrency(data.monthlyContribution),
        }),
        ...(data.category !== undefined && {
          category: GoalCategory[data.category],
        }),
        ...(data.dateFinal !== undefined && {
          dateFinal: data.dateFinal.toISOString(),
        }),
      };

      updateMutation.mutate({
        id: selected.id,
        body: updatedData,
      });
    } else {
      createMutation.mutate({
        title: data.title,
        targetValue: parseCurrency(data.targetValue),
        amountSaved: parseCurrency(data.amountSaved),
        monthlyContribution: parseCurrency(data.monthlyContribution),
        category: data.category,
        dateFinal: data.dateFinal.toISOString(),
        status: data.status as GoalStatus,
        eventKey: eventKey.current,
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <ModalBackground>
      <Modal.Root onClose={onClose} className={s.modal__root}>
        <Modal.Header
          title={`${selected ? 'Atualizar ' : 'Criar '} meta financeira`}
          onClose={onClose}
        />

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
