import type { Metadata } from 'next';
import s from './page.module.scss';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';
import { RegisterView } from './_components/register-view';
import { LogoName } from '@/components/shared/logo-name/logo-name';
import { GuestValidator } from '@/components/providers/guest-validator';

export const metadata: Metadata = {
  title: 'Criar conta',
  description: 'Criar conta',
};

export default function RegisterPage() {
  return (
    <GuestValidator>
      <section className={s.register__wrapper}>
        <div className={s.register__container}>
          <div className={s.register__header}>
            <Link href={'/'} aria-label="Voltar">
              <ChevronLeftIcon size={24} color="currentColor" />
            </Link>
            <h1>Vamos criar sua conta</h1>
          </div>

          <RegisterView />

          <LogoName />
        </div>
      </section>
    </GuestValidator>
  );
}
