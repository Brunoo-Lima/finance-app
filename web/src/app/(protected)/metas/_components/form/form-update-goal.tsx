import s from './_form.module.scss';
import { GoalCategory, IGoal, IUpdateGoalRequest } from '@/@types/IGoal';
import { Modal } from '@/components/ui/modal';
import { ModalBackground } from '@/components/ui/modal-background';
import { Button } from '@/components/ui/button/button';
import * as Input from '@/components/ui/input/input';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  IUpdateGoalFormSchema,
  updateGoalFormSchema,
} from '@/validations/goal-form-schema';
import { toast } from 'sonner';
import { Dropdown } from '@/components/ui/dropdown/dropdown';
import {
  formatCurrencyBR,
  formatCurrencyInput,
  parseCurrency,
} from '@/utils/format-currency';
import { parse } from 'date-fns';
import { DatePicker } from '@/components/ui/date-picker/date-picker';
import { useUpdateGoal } from '@/api';
import { getErrorMessage } from '@/utils/error-get-message';
import { goalCategoryList } from '@/utils/goal-category-list';

interface IFormUpdateGoalProps {
  selected: IGoal | null;
  onClose: () => void;
  onSave: () => void;
}

export const FormUpdateGoal = ({
  selected,
  onClose,
  onSave,
}: IFormUpdateGoalProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IUpdateGoalFormSchema>({
    resolver: zodResolver(updateGoalFormSchema),
    defaultValues: {
      title: selected?.title,
      category: selected?.category as GoalCategory,
      monthlyContribution: formatCurrencyBR(
        selected?.monthlyContribution as number,
      ),
      targetValue: formatCurrencyBR(selected?.targetValue as number),
      dateFinal: selected
        ? parse(selected.dateFinal.slice(0, 10), 'yyyy-MM-dd', new Date())
        : new Date(),
    },
    mode: 'onChange',
  });

  const { mutate, isPending } = useUpdateGoal({
    onSuccess: () => {
      toast.success('Meta atualizada');
      onSave();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleInputValueNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrencyInput(e.target.value);
    e.target.value = formatted;
  };

  const onSubmit: SubmitHandler<IUpdateGoalFormSchema> = (data) => {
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

      mutate({
        id: selected.id,
        body: updatedData,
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
                  value={field.value}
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
