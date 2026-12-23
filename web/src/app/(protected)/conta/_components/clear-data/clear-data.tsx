'use client';

import { Button } from '@/components/ui/button/button';
import s from './_clear-data.module.scss';
import { useModalState } from '@/hooks/use-modal-state';
import { useRouter } from 'next/navigation';
import { DialogConfirm } from '@/components/shared/dialog/dialog-confirm';
import { useClearAccountData, useDeleteUser } from '@/api';
import { toast } from 'sonner';
import { getErrorMessage } from '@/utils/error-get-message';
import { useAuth } from '@/hooks/use-auth';

export const ClearData = () => {
  const router = useRouter();
  const { user } = useAuth();
  const clearAccountDataMutation = useClearAccountData({
    onSuccess: () => {
      setShowConfirm(false);
      toast.success('Dados da conta excluidos com sucesso!');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
  const deleteMutation = useDeleteUser({
    onSuccess: () => {
      setShowConfirm(false);
      toast.success('Conta excluída com sucesso!');
      router.replace('/');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const { showConfirm, setShowConfirm, setPendingAction, pendingAction } =
    useModalState<string, 'delete-account' | 'clear-data'>();

  const handleDeleteAccount = () => {
    setPendingAction('delete-account');
    setShowConfirm(true);
  };

  const handleClearData = () => {
    setPendingAction('clear-data');
    setShowConfirm(true);
  };

  const handleConfirm = async () => {
    if (pendingAction === 'delete-account' && user) {
      await deleteMutation.mutateAsync(user.id);
    }

    if (pendingAction === 'clear-data') {
      await clearAccountDataMutation.mutateAsync();
    }
  };

  return (
    <>
      <p>
        Ao limpar seus dados, todos os seus dados serão excluídos
        permanentemente.
      </p>
      <Button variant="ghost" onClick={handleClearData}>
        Limpar dados
      </Button>

      <p>Ao limpar seus dados, você perderá o acesso à sua conta.</p>
      <Button
        variant="outline"
        className={s.button__delete}
        onClick={handleDeleteAccount}
      >
        Excluir conta
      </Button>

      {showConfirm && (
        <DialogConfirm
          information={
            pendingAction === 'delete-account'
              ? 'Tem certeza que deseja excluir sua conta? Todos os seus dados serão excluídos permanentemente e você perderá o acesso.'
              : 'Tem certeza que deseja limpar seus dados? Essa ação excluirá permanentemente suas transações e metas, mas manterá sua conta.'
          }
          onCancel={() => {
            setShowConfirm(false);
          }}
          onConfirm={handleConfirm}
        />
      )}
    </>
  );
};
