import s from './logo.module.scss';
import Image from 'next/image';

export const LogoName = () => {
  return (
    <div className={s.logo__name}>
      <Image src="/logo/logo.svg" alt="logo" height={24} width={24} />
      <span>MasterCash</span>
    </div>
  );
};
