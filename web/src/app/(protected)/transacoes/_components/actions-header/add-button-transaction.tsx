'use client';

import { ArrowUpDownIcon } from 'lucide-react';

import { Button } from '@/components/ui/button/button';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FormUpsertTransaction = dynamic(
  () =>
    import('../form/form-upsert-transaction').then(
      (mod) => mod.FormUpsertTransaction,
    ),
  { ssr: false },
);

export const AddButtonTransaction = () => {
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);

  return (
    <>
      <Button variant="default" onClick={() => setIsOpenModal(true)}>
        Nova Transação <ArrowUpDownIcon size={18} />
      </Button>

      {isOpenModal && (
        <FormUpsertTransaction
          selected={null}
          onClose={() => setIsOpenModal(false)}
        />
      )}
    </>
  );
};
