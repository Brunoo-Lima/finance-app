'use client';

import { useGetBalance } from '@/api';
import {
  Card,
  CardContent,
  CardHeader,
  CardIcon,
  CardTitle,
} from '@/components/ui/card/card';
import { formatCurrencyBR } from '@/utils/format-currency';
import { PiggyBankIcon, TrendingDownIcon, TrendingUpIcon } from 'lucide-react';

export const StatsCards = () => {
  const { data } = useGetBalance();

  return (
    <>
      <Card>
        <CardHeader>
          <CardIcon background="#ffffff14">
            <PiggyBankIcon size={16} color="#ffffff" />
          </CardIcon>

          <CardTitle>Investido</CardTitle>
        </CardHeader>

        <CardContent>
          <h2>{formatCurrencyBR(data?.invested || 0)}</h2>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardIcon background="#39be0014">
            <TrendingUpIcon size={16} color="#39BE00" />
          </CardIcon>

          <CardTitle>Receita</CardTitle>
        </CardHeader>

        <CardContent>
          <h2>{formatCurrencyBR(data?.income || 0)}</h2>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardIcon background="#f6352e14">
            <TrendingDownIcon size={16} color="#E93030" />
          </CardIcon>

          <CardTitle>Despesas</CardTitle>
        </CardHeader>

        <CardContent>
          <h2>{formatCurrencyBR(data?.expense || 0)}</h2>
        </CardContent>
      </Card>
    </>
  );
};
