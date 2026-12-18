'use client';

import { useGetBalance } from '@/api';
import type { BalanceQueryParams } from '@/api/balance';
import {
  Card,
  CardContent,
  CardHeader,
  CardIcon,
  CardTitle,
} from '@/components/ui/card/card';
import { formatCurrencyBR } from '@/utils/format-currency';
import {
  ChartCandlestickIcon,
  TrendingDownIcon,
  TrendingUpIcon,
} from 'lucide-react';
import s from './_stats-cards.module.scss';

export const getVariation = (current: number, previous: number) => {
  if (previous === 0) return null; // sem base de comparação
  return Math.round(((current - previous) / previous) * 100);
};

export const StatsCards = ({
  balanceParams,
}: {
  balanceParams?: BalanceQueryParams;
}) => {
  const { data } = useGetBalance(balanceParams);

  const variationIncome = getVariation(
    data?.current?.income ?? 0,
    data?.previous?.income ?? 0,
  );

  const variationExpense = getVariation(
    data?.current?.expense ?? 0,
    data?.previous?.expense ?? 0,
  );

  return (
    <>
      <Card>
        <CardHeader>
          <CardIcon background="#ffffff14">
            <ChartCandlestickIcon size={16} color="#ffffff" />
          </CardIcon>

          <CardTitle>Investido</CardTitle>
        </CardHeader>

        <CardContent>
          <h2>{formatCurrencyBR(data?.invested ?? 0)}</h2>
        </CardContent>
      </Card>

      <Card className={s.card}>
        <CardHeader>
          <CardIcon background="#39be0014">
            <TrendingUpIcon size={16} color="#39BE00" />
          </CardIcon>

          <CardTitle>Receita</CardTitle>
        </CardHeader>

        <CardContent className={s.card__content}>
          <h2>{formatCurrencyBR(data?.current.income ?? 0)}</h2>

          {variationIncome !== null && (
            <span
              style={{ color: variationIncome >= 0 ? '#39be00' : '#EF4444' }}
            >
              {variationIncome >= 0 ? (
                <TrendingUpIcon size={16} color="#39BE00" />
              ) : (
                <TrendingDownIcon size={16} color="#E93030" />
              )}{' '}
              {Math.abs(variationIncome)}%
            </span>
          )}
        </CardContent>
      </Card>

      <Card className={s.card}>
        <CardHeader>
          <CardIcon background="#f6352e14">
            <TrendingDownIcon size={16} color="#E93030" />
          </CardIcon>

          <CardTitle>Despesas</CardTitle>
        </CardHeader>

        <CardContent className={s.card__content}>
          <h2>{formatCurrencyBR(data?.current?.expense ?? 0)}</h2>

          {variationExpense !== null && (
            <span
              style={{ color: variationExpense >= 0 ? '#EF4444' : '#39be00' }}
            >
              {variationExpense >= 0 ? (
                <TrendingUpIcon size={16} color="#EF4444" />
              ) : (
                <TrendingDownIcon size={16} color="#39BE00" />
              )}{' '}
              {Math.abs(variationExpense)}%
            </span>
          )}
        </CardContent>
      </Card>
    </>
  );
};
