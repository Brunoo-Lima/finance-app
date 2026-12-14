'use client';

import { useForm } from 'react-hook-form';
import s from './_account-form.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  accountFormSchema,
  IAccountFormSchema,
} from '@/validations/account-form-schema';
import * as Input from '@/components/ui/input/input';
import { Button } from '@/components/ui/button/button';
import { useModalState } from '@/hooks/use-modal-state';
import { DialogSuccess } from '@/components/ui/dialog/dialog-success';
import { useAuth } from '@/hooks/use-auth';
import { useUpdateUser } from '@/api/user';
import { toast } from 'sonner';
import { getErrorMessage } from '@/api/errors';

export const AccountForm = () => {
  const { user } = useAuth();
  const updateUser = useUpdateUser();
  const { showSuccess, setShowSuccess } = useModalState<string, string>();
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<IAccountFormSchema>({
    resolver: zodResolver(accountFormSchema),
    values: user ? { name: user.name, email: user.email } : undefined,
    resetOptions: { keepDirtyValues: true },
  });

  const onSubmit = async (data: IAccountFormSchema) => {
    try {
      if (!user) return;

      await updateUser.mutateAsync({ id: user.id, body: data });
      setShowSuccess(true);
    } catch (error) {
      toast.error(
        getErrorMessage(error, 'Não foi possível atualizar os dados da conta.'),
      );
    }
  };

  return (
    <>
      <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
        <Input.Root>
          <Input.Label>Nome</Input.Label>
          <Input.FormField placeholder="Digite o nome" {...register('name')} />
          <Input.ErrorMessage message={errors.name?.message} />
        </Input.Root>

        <Input.Root>
          <Input.Label>Nome</Input.Label>
          <Input.FormField
            type="email"
            placeholder="Digite o e-mail"
            {...register('email')}
          />
          <Input.ErrorMessage message={errors.email?.message} />
        </Input.Root>

        <Input.Root>
          <Input.Label>Membro desde</Input.Label>
          <Input.FormField placeholder="14/01/2026" disabled />
        </Input.Root>

        <Button
          className={s.button}
          variant="default"
          type="submit"
          disabled={!isDirty || updateUser.isPending}
        >
          Salvar alterações
        </Button>
      </form>

      {showSuccess && (
        <DialogSuccess
          description="Conta atualizada com sucesso!"
          onConfirm={() => {
            setShowSuccess(false);
          }}
        />
      )}
    </>
  );
};
