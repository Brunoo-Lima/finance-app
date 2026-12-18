'use client';

import { Username } from '@/components/shared/username/username';
import s from './_sub-username.module.scss';
import { useState } from 'react';
import { formatCurrencyBR } from '@/utils/format-currency';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useGetBalance } from '@/api';
import { format } from 'date-fns';
import { usePeriodFilter } from '@/hooks/use-period-filter';

export const SubUsernameBalance = () => {
  const { from, to } = usePeriodFilter();
  const { data } = useGetBalance({
    from: from ? format(from, 'yyyy-MM-dd') : undefined,
    to: to ? format(to, 'yyyy-MM-dd') : undefined,
  });
  const [isVisibleBalance, setIsVisibleBalance] = useState<boolean>(false);

  return (
    <div className={s.sub__username}>
      <Username />

      <div className={s.balance}>
        <p>Saldo:</p>

        <strong>
          {isVisibleBalance
            ? [1, 2, 3, 4, 5].map((index) => <span key={index}></span>)
            : formatCurrencyBR(data?.balance ?? 0)}
        </strong>
        {isVisibleBalance ? (
          <EyeIcon
            size={24}
            className={s.icon}
            onClick={() => setIsVisibleBalance(false)}
          />
        ) : (
          <EyeOffIcon
            size={24}
            className={s.icon}
            onClick={() => setIsVisibleBalance(true)}
          />
        )}
      </div>
    </div>
  );
};
