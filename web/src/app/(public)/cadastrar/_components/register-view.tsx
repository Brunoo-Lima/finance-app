'use client';

import Loading from '@/components/ui/loading/loading';
import dynamic from 'next/dynamic';

const RegisterForm = dynamic(
  () => import('./register-form/register-form').then((mod) => mod.RegisterForm),
  { loading: () => <Loading size={32} /> },
);

export const RegisterView = () => {
  return <RegisterForm />;
};
