'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  ArrowLeftRightIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  TargetIcon,
  UserIcon,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import s from './_sidebar.module.scss';
import Link from 'next/link';

const items = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboardIcon,
  },
  {
    title: 'Transações',
    href: '/transacoes',
    icon: ArrowLeftRightIcon,
  },
  {
    title: 'Metas',
    href: '/metas',
    icon: TargetIcon,
  },
  {
    title: 'Conta',
    href: '/conta',
    icon: UserIcon,
  },
];

export const NavItems = () => {
  const pathname = usePathname();
  const { logout } = useAuth();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <>
      <nav className={s.sidebar__items}>
        {items.map((item, index) => (
          <div key={index} className={s.nav__item_wrapper}>
            <Link
              href={item.href}
              className={`${s.nav__item} ${pathname.includes(item.href) ? s.active : ''}`}
              onMouseEnter={() => setHoveredItem(item.title)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {<item.icon />}
              <span className={s.nav__text}>{item.title}</span>
            </Link>

            {hoveredItem === item.title && (
              <div className={s.tooltip} data-testid="tooltip">
                {item.title}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className={s.sidebar__logout}>
        <button type="button" className={s.button__logout} onClick={logout}>
          <LogOutIcon size={20} />
          <span className={s.nav__text}>Sair</span>
        </button>
      </div>
    </>
  );
};
