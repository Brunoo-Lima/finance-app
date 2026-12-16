'use client';

import { ITransaction } from '@/@types/ITransaction';
import { TableRow } from './table-row';
import s from './_table.module.scss';
import { DialogDelete } from './dialog-delete/dialog-delete';
import { useModalState } from '@/hooks/use-modal-state';
import { useTransactions } from '@/hooks/use-transactions';
import dynamic from 'next/dynamic';

const FormUpdateTransaction = dynamic(
  () =>
    import('../form/form-update-transaction').then(
      (mod) => mod.FormUpdateTransaction,
    ),
  { ssr: false },
);

export type IModalType = 'edit' | 'delete';

interface ITableDataProps {
  data: ITransaction[];
  isEmpty?: boolean;
  onDelete: (id: string) => void;
}

export const TableData = ({ data, isEmpty, onDelete }: ITableDataProps) => {
  const { activeModal, setActiveModal } = useModalState<IModalType, string>();
  const {
    selectedTransactionId,
    handleSelectedTransactionId,
    selectedTransaction,
    handleSelectedTransaction,
  } = useTransactions();

  const handleEditTransaction = (transaction: ITransaction) => {
    setActiveModal('edit');
    handleSelectedTransaction(transaction);
  };

  const handleConfirmDelete = (id: string) => {
    handleSelectedTransactionId(id);
    setActiveModal('delete');
  };

  const handleDelete = () => {
    if (selectedTransactionId) {
      onDelete(selectedTransactionId);
      setActiveModal(null);
    }
  };

  return (
    <>
      <div className={s.table__wrapper}>
        <table className={s.table__data}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Tipo</th>
              <th>Categoria</th>
              <th>Método</th>
              <th>Valor</th>
              <th>Data</th>
              <th className={s.th__actions}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((item) => (
              <TableRow
                key={item.id}
                item={item}
                onEdit={() => handleEditTransaction(item)}
                onDelete={() => handleConfirmDelete(item.id)}
              />
            ))}
          </tbody>
        </table>

        {isEmpty && <p className={s.is__empty}>Não há transações</p>}
      </div>

      {activeModal === 'edit' && (
        <FormUpdateTransaction
          transaction={selectedTransaction}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'delete' && (
        <DialogDelete
          onConfirm={handleDelete}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
};
