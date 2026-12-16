'use client';

import Loading from '@/components/ui/loading/loading';
import dynamic from 'next/dynamic';

const AccountForm = dynamic(
  () => import('./account-form').then((mod) => mod.AccountForm),
  { loading: () => <Loading size={32} /> },
);

export const AccountFormView = () => {
  return <AccountForm />;
};
