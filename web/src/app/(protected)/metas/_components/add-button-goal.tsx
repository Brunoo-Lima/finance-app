'use client';

import { Button } from '@/components/ui/button/button';
import { PlusIcon } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FormCreateGoal = dynamic(
  () => import('./form/form-create-goal').then((mod) => mod.FormCreateGoal),
  { ssr: false },
);

export const AddButtonGoal = () => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  return (
    <>
      <Button variant="default" onClick={() => setOpenModal(true)}>
        Nova meta
        <PlusIcon size={16} />
      </Button>

      {openModal && <FormCreateGoal onClose={() => setOpenModal(false)} />}
    </>
  );
};
