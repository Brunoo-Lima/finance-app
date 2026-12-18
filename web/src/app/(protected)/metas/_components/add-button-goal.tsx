'use client';

import { Button } from '@/components/ui/button/button';
import { PlusIcon } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FormUpsertGoal = dynamic(
  () => import('./form/form-upsert-goal').then((mod) => mod.FormUpsertGoal),
  { ssr: false },
);

export const AddButtonGoal = () => {
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);

  return (
    <>
      <Button variant="default" onClick={() => setIsOpenModal(true)}>
        Nova meta
        <PlusIcon size={16} />
      </Button>

      {isOpenModal && (
        <FormUpsertGoal selected={null} onClose={() => setIsOpenModal(false)} />
      )}
    </>
  );
};
