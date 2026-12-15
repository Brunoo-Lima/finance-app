import s from './_form.module.scss';
import { GoalStatus, IGoal, IUpdateGoalStatusRequest } from '@/@types/IGoal';
import { Modal } from '@/components/ui/modal';
import { ModalBackground } from '@/components/ui/modal-background';
import { Button } from '@/components/ui/button/button';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  IUpdateGoalStatusFormSchema,
  updateGoalStatusFormSchema,
} from '@/validations/goal-form-schema';
import { toast } from 'sonner';
import { Dropdown } from '@/components/ui/dropdown/dropdown';
import { useUpdateGoalStatus } from '@/api';
import { getErrorMessage } from '@/utils/error-get-message';

interface IFormUpdateGoalStatusProps {
  selected: IGoal | null;
  onClose: () => void;
  onSave: () => void;
}

export const FormUpdateGoalStatus = ({
  selected,
  onClose,
  onSave,
}: IFormUpdateGoalStatusProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IUpdateGoalStatusFormSchema>({
    resolver: zodResolver(updateGoalStatusFormSchema),
    defaultValues: {
      status: selected?.status as GoalStatus,
    },
    mode: 'onChange',
  });

  const { mutate, isPending } = useUpdateGoalStatus({
    onSuccess: () => {
      toast.success('Status da meta atualizado');
      onSave();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const onSubmit: SubmitHandler<IUpdateGoalStatusFormSchema> = (data) => {
    if (selected) {
      const updateStatus: IUpdateGoalStatusRequest = {
        status: GoalStatus[data.status],
      };

      mutate({
        id: selected.id,
        body: updateStatus,
      });
    }
  };

  return (
    <ModalBackground>
      <Modal.Root onClose={onClose} className={s.modal__root}>
        <Modal.Header title="Editar meta financeira" onClose={onClose} />

        <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
          <Modal.Content className={s.modal__content}>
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
