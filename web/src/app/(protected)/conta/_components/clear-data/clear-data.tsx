'use client';

import { Button } from '@/components/ui/button/button';
import s from './_clear-data.module.scss';
import { useModalState } from '@/hooks/use-modal-state';
import { DialogSuccess } from '@/components/shared/dialog/dialog-success';
import { useRouter } from 'next/navigation';
import { DialogConfirm } from '@/components/shared/dialog/dialog-confirm';
import { useTransactions } from '@/hooks/use-transactions';
import { useAuth } from '@/hooks/use-auth';

export const ClearData = () => {
  const router = useRouter();
  const { deleteUser } = useAuth();
  const { handleDeleteDataUser } = useTransactions();
  const {
    showSuccess,
    setShowSuccess,
    showConfirm,
    setShowConfirm,
    setPendingAction,
    pendingAction,
  } = useModalState<string, 'delete-account' | 'clear-data'>();

  const handleDeleteAccount = () => {
    setPendingAction('delete-account');
    setShowConfirm(true);
  };

  const handleClearData = () => {
    setPendingAction('clear-data');
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    setShowSuccess(true);

    if (pendingAction === 'delete-account') {
      deleteUser();
      router.push('/');
    }

    if (pendingAction === 'clear-data') {
      handleDeleteDataUser();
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

      {showSuccess && (
        <DialogSuccess
          description={
            pendingAction === 'delete-account'
              ? 'Conta excluída com sucesso!'
              : 'Dados excluídos com sucesso!'
          }
          onConfirm={() => {
            setShowSuccess(false);
          }}
        />
      )}

      {showConfirm && (
        <DialogConfirm
          information={
            pendingAction === 'delete-account'
              ? 'Tem certeza que deseja excluir sua conta? Sua conta será excluída permanentemente.'
              : 'Tem certeza que deseja limpar seus dados? Os seus dados serão excluídos permanentemente.'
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
