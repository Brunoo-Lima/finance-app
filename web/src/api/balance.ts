import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions } from '@tanstack/react-query';
import { api } from './api';
import { IBalance } from '@/@types';

export const getBalance = async () => {
  const { data } = await api.get<IBalance>('/transactions/balance');
  return data;
};

export const useGetBalance = (
  options?: Omit<UseQueryOptions<IBalance>, 'queryKey' | 'queryFn'>,
) =>
  useQuery({
    queryKey: ['transactions', 'balance'],
    queryFn: getBalance,
    ...options,
  });
