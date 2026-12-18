import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions } from '@tanstack/react-query';
import { api } from './api';
import { IBalance } from '@/@types';

export interface BalanceQueryParams {
  from?: string;
  to?: string;
}

export const getBalance = async (params?: BalanceQueryParams) => {
  const { data } = await api.get<IBalance>('/transactions/balance', { params });

  return data;
};

export const useGetBalance = (
  params?: BalanceQueryParams,
  options?: Omit<UseQueryOptions<IBalance>, 'queryKey' | 'queryFn'>,
) =>
  useQuery({
    queryKey: ['transactions', 'balance', params],
    queryFn: () => getBalance(params),
    ...options,
  });
