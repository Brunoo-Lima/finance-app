'use client';

import Loading from '@/components/ui/loading/loading';
import dynamic from 'next/dynamic';

const PasswordForm = dynamic(
  () => import('./password-form').then((mod) => mod.PasswordForm),
  { loading: () => <Loading size={32} /> },
);

export const PasswordFormView = () => {
  return <PasswordForm />;
};
