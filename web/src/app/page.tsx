import type { Metadata } from 'next';
import s from './page.module.scss';
import { LoginForm } from '@/components/layouts/login-form/login-form';
import Image from 'next/image';
import { GuestValidator } from '@/components/providers/guest-validator';

export const metadata: Metadata = {
  title: 'Login | MasterCash',
  description: 'Login para sua conta.',
};

export default function LoginPage() {
  return (
    <GuestValidator>
      <section className={s.login__wrapper}>
        <div className={s.login__container}>
          <div className={s.login}>
            <div className={s.login__header}>
              <div className={s.logo__name}>
                <Image src="/logo/logo.svg" alt="logo" height={50} width={50} />
                <span>MasterCash</span>
              </div>

              <h1>Bem vindo a plataforma</h1>
              <p>Faça login para continuar</p>
            </div>

            <LoginForm />
          </div>
        </div>

        <div className={s.login__background} />
      </section>
    </GuestValidator>
  );
}
