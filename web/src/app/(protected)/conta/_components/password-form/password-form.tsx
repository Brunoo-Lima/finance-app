'use client';

import { useForm } from 'react-hook-form';
import s from './_password-form.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button/button';
import {
  changePasswordFormSchema,
  IChangePasswordFormSchema,
} from '@/validations/password-form-schema';
import { InputPassword } from '@/components/ui/input/input-password/input-password';
import { DialogSuccess } from '@/components/ui/dialog/dialog-success';
import { useModalState } from '@/hooks/use-modal-state';
import { useChangePassword } from '@/api/user';
import { toast } from 'sonner';
import { getErrorMessage } from '@/api/errors';

export const PasswordForm = () => {
  const changePassword = useChangePassword();
  const { showSuccess, setShowSuccess } = useModalState<string, string>();
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<IChangePasswordFormSchema>({
    resolver: zodResolver(changePasswordFormSchema),
    defaultValues: {
      currentPassword: '',
      password: '',
      confirmPassword: '',
    },
    resetOptions: { keepDirtyValues: true },
  });

  const onSubmit = async (data: IChangePasswordFormSchema) => {
    try {
      await changePassword.mutateAsync({
        currentPassword: data.currentPassword,
        newPassword: data.password,
      });
      setShowSuccess(true);
    } catch (error) {
      toast.error(
        getErrorMessage(error, 'Não foi possível atualizar a senha.'),
      );
    }
  };

  return (
    <>
      <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
        <InputPassword
          label="Senha atual"
          placeholder="Digite a senha atual"
          maxLength={6}
          {...register('currentPassword')}
          error={errors.currentPassword}
        />
        <InputPassword
          label="Nova senha"
          placeholder="Digite a nova senha"
          maxLength={6}
          {...register('password')}
          error={errors.password}
        />

        <InputPassword
          label="Confirmação de senha"
          placeholder="Digite a confirmação de senha"
          maxLength={6}
          {...register('confirmPassword')}
          error={errors.confirmPassword}
        />

        <Button
          className={s.button}
          variant="default"
          type="submit"
          disabled={!isDirty || changePassword.isPending}
        >
          Atualizar senha
        </Button>
      </form>

      {showSuccess && (
        <DialogSuccess
          description="A senha foi alterada com sucesso!"
          onConfirm={() => {
            setShowSuccess(false);
          }}
        />
      )}
    </>
  );
};
