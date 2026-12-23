import type { Metadata } from 'next';
import s from './page.module.scss';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';
import { ForgotPasswordForm } from '@/app/(public)/esqueci-senha/_components/forgot-password-form/forgot-password-form';
import { LogoName } from '@/components/shared/logo-name/logo-name';
import { GuestValidator } from '@/components/providers/guest-validator';

export const metadata: Metadata = {
  title: 'Esqueci minha senha',
  description: 'Esqueci minha senha.',
};

export default function ForgotPasswordPage() {
  return (
    <GuestValidator>
      <section className={s.forgot__password__wrapper}>
        <div className={s.forgot__password__container}>
          <div className={s.forgot__password__header}>
            <Link href={'/'}>
              <ChevronLeftIcon size={24} color="currentColor" />
            </Link>
            <h1>Esqueci minha senha</h1>
          </div>

          <p>
            Insira o seu e-mail para enviarmos as instruções para redefinir sua
            senha.
          </p>

          <ForgotPasswordForm />

          <LogoName />
        </div>
      </section>
    </GuestValidator>
  );
}
