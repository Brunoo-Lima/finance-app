'use client';

import { SubmitHandler, useForm } from 'react-hook-form';
import s from './_password-form.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button/button';
import {
  changePasswordFormSchema,
  IChangePasswordFormSchema,
} from '@/validations/password-form-schema';
import { InputPassword } from '@/components/ui/input/input-password/input-password';
import { useChangePassword } from '@/api/user';
import { toast } from 'sonner';
import { getErrorMessage } from '@/utils/error-get-message';
import { useAuth } from '@/hooks/use-auth';

export const PasswordForm = () => {
  const { logout } = useAuth();
  const changePassword = useChangePassword({
    onSuccess: () => {
      toast.success('Senha atualizada com sucesso!');
      logout();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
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

  const onSubmit: SubmitHandler<IChangePasswordFormSchema> = (data) => {
    changePassword.mutate({
      currentPassword: data.currentPassword,
      newPassword: data.password,
    });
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

        <p className={s.observation}>
          Atenção:
          <span>
            {' '}
            Após alterar a senha, você será redirecionado para a tela de login
            para entrar com a nova senha.
          </span>
        </p>
      </form>
    </>
  );
};
