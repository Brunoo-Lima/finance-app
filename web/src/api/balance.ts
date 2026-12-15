import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions } from '@tanstack/react-query';
import { api } from './api';
import type { Balance } from './types';

export const getBalance = async () => {
  const { data } = await api.get<Balance>('/transactions/balance');

  return data;
};

export const useGetBalance = (
  options?: Omit<UseQueryOptions<Balance>, 'queryKey' | 'queryFn'>,
) =>
  useQuery({
    queryKey: ['transactions', 'balance'],
    queryFn: getBalance,
    ...options,
  });
