import { ShieldIcon, UserIcon } from 'lucide-react';
import s from './_account.module.scss';
import { ClearData } from './clear-data/clear-data';
import { PasswordFormView } from './password-form/password-form-view';
import { AccountFormView } from './account-form/account-form-view';

export const Account = () => {
  return (
    <div className={s.account__wrapper}>
      <div className={s.card__container}>
        <div className={s.card__header}>
          <UserIcon size={24} />
          <strong>Informações do perfil</strong>
        </div>

        <AccountFormView />
      </div>

      <div className={s.card__container}>
        <div className={s.card__header}>
          <ShieldIcon size={24} />
          <strong>Segurança</strong>
        </div>

        <PasswordFormView />
      </div>

      <div className={s.card__container}>
        <ClearData />
      </div>
    </div>
  );
};
