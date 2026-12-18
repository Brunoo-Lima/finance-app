import { StatsCards } from '@/app/(protected)/transacoes/_components/stats-cards/stats-cards';
import s from './_stats.module.scss';
import {
  Card,
  CardContent,
  CardHeader,
  CardIcon,
  CardTitle,
} from '@/components/ui/card/card';
import { PiggyBankIcon } from 'lucide-react';
import { useGetBalance } from '@/api';
import { format } from 'date-fns';
import { usePeriodFilter } from '@/hooks/use-period-filter';

export const Stats = () => {
  const { from, to } = usePeriodFilter();
  const { data } = useGetBalance({
    from: from ?? undefined,
    to: to ?? undefined,
  });

  const income = data?.income ?? 0;
  const expense = data?.expense ?? 0;

  const savingsRate =
    income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  const rateColor =
    savingsRate >= 20 ? '#39be00' : savingsRate >= 0 ? '#facc15' : '#EF4444';

  return (
    <div className={s.cards__wrapper}>
      <StatsCards
        balanceParams={{
          from: from ? format(from, 'yyyy-MM-dd') : undefined,
          to: to ? format(to, 'yyyy-MM-dd') : undefined,
        }}
      />

      <Card>
        <CardHeader>
          <CardIcon background="#ffffff14">
            <PiggyBankIcon size={16} color="#ffffff" />
          </CardIcon>

          <CardTitle>Taxa de poupança</CardTitle>
        </CardHeader>

        <CardContent>
          <h2 style={{ color: rateColor }}>
            {income > 0 ? `${savingsRate}%` : '—'}
          </h2>
        </CardContent>
      </Card>
    </div>
  );
};
