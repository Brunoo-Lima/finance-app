import s from './_sidebar.module.scss';

import Image from 'next/image';
import { NavItems } from './nav-items';

export const Sidebar = () => {
  return (
    <aside className={s.sidebar}>
      <div className={s.sidebar__header}>
        <Image
          src="/logo/logo.svg"
          alt="logo"
          height={32}
          width={32}
          loading="lazy"
        />
        <strong className={s.logo}>MasterCash</strong>
        <small>v4.0</small>
      </div>

      <NavItems />
    </aside>
  );
};
