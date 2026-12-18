import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import type {
  UseMutationOptions,
  UseQueryOptions,
} from '@tanstack/react-query';
import { api, createEventKey } from './api';
import type { PageParams, PageResponse } from './types';
import {
  ICreateTransactionRequest,
  ITransaction,
  IUpdateTransactionRequest,
  PaymentMethod,
  TransactionCategory,
  TransactionType,
} from '@/@types';

export const transactionKeys = {
  all: ['transactions'] as const,
  detail: (id: string) => ['transactions', id] as const,
  byCategory: ({ from, to }: ByCategoryParams) =>
    ['transactions', 'by-category', from, to] as const,
};

export interface TransactionQueryParams extends PageParams {
  search?: string;
  category?: TransactionCategory;
  type?: TransactionType;
  payment?: PaymentMethod;
  from?: string; // yyyy-MM-dd
  to?: string;
}

// export const getTransactions = async (params?: PageParams) => {
//   const { data } = await api.get<PageResponse<ITransaction>>('/transactions', {
//     params,
//   });

//   return {
//     list: data.content,
//     page: data.page + 1,
//     totalPages: data.totalPages,
//     size: data.size,
//   };
// };

export const getTransactions = async (params?: TransactionQueryParams) => {
  const { page, ...rest } = params ?? {};

  const { data } = await api.get<PageResponse<ITransaction>>('/transactions', {
    params: {
      ...rest,
      page: page != null ? page - 1 : undefined, // 1-based -> 0-based
    },
  });

  return {
    list: data.content,
    page: data.page + 1,
    totalPages: data.totalPages,
    size: data.size,
  };
};

export const useGetTransactions = (
  params?: TransactionQueryParams,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getTransactions>>>,
    'queryKey' | 'queryFn'
  >,
) =>
  useQuery({
    queryKey: [...transactionKeys.all, params],
    queryFn: () => getTransactions(params),
    ...options,
    placeholderData: keepPreviousData, // evita "piscar" ao trocar o mês
  });

export const getTransactionById = async (id: string) => {
  const { data } = await api.get<ITransaction>(`/transactions/${id}`);
  return data;
};

export const useTransactionById = (
  id: string,
  options?: Omit<UseQueryOptions<ITransaction>, 'queryKey' | 'queryFn'>,
) =>
  useQuery({
    queryKey: transactionKeys.detail(id),
    queryFn: () => getTransactionById(id),
    enabled: Boolean(id),
    ...options,
  });

export const createTransaction = async (body: ICreateTransactionRequest) => {
  const { eventKey, ...payload } = body;

  const { data } = await api.post<ITransaction>('/transactions', payload, {
    headers: { 'Event-Key': eventKey ?? createEventKey() },
  });
  return data;
};

export const useCreateTransaction = (
  options?: UseMutationOptions<
    ITransaction,
    unknown,
    ICreateTransactionRequest
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTransaction,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: transactionKeys.all });
      return options?.onSuccess?.(...args);
    },
  });
};

export const updateTransaction = async ({
  id,
  body,
}: {
  id: string;
  body: IUpdateTransactionRequest;
}) => {
  const { data } = await api.patch<ITransaction>(`/transactions/${id}`, body);
  return data;
};

export const useUpdateTransaction = (
  options?: UseMutationOptions<
    ITransaction,
    unknown,
    { id: string; body: IUpdateTransactionRequest }
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTransaction,
    ...options,
    onSuccess: async (data, variables, ...rest) => {
      await queryClient.invalidateQueries({ queryKey: transactionKeys.all });
      return options?.onSuccess?.(data, variables, ...rest);
    },
  });
};

export const deleteTransaction = async (id: string) => {
  await api.delete(`/transactions/${id}`);
};

export const useDeleteTransaction = (
  options?: UseMutationOptions<void, unknown, string>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTransaction,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: transactionKeys.all });
      return options?.onSuccess?.(...args);
    },
  });
};

type ByCategoryParams = {
  from?: string; // 'yyyy-MM-dd'
  to?: string; // 'yyyy-MM-dd'
};

export const getTransactionsByCategory = async ({
  from,
  to,
}: ByCategoryParams = {}) => {
  const { data } = await api.get<{ category: string; total: number }[]>(
    '/transactions/summary/by-category',
    { params: { start: from, end: to } },
  );

  return data;
};

export const useGetTransactionsByCategory = (
  params: ByCategoryParams = {},
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getTransactionsByCategory>>>,
    'queryKey' | 'queryFn'
  >,
) =>
  useQuery({
    queryKey: transactionKeys.byCategory(params),
    queryFn: () => getTransactionsByCategory(params),
    ...options,
    placeholderData: keepPreviousData,
  });
