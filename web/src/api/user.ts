import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
  UseMutationOptions,
  UseQueryOptions,
} from '@tanstack/react-query';
import { api } from './api';
import type {
  IChangePasswordRequest,
  IUpdateUserRequest,
  IUser,
} from '@/@types';
import { PageParams, PageResponse } from './types';

export const userKeys = {
  all: ['users'] as const,
  me: () => ['users', 'me'] as const,
};

export const getUsers = async (params?: PageParams) => {
  const { data } = await api.get<PageResponse<IUser>>('/users', { params });
  return data;
};

export const useUsers = (
  params?: PageParams,
  options?: Omit<UseQueryOptions<PageResponse<IUser>>, 'queryKey' | 'queryFn'>,
) =>
  useQuery({
    queryKey: [...userKeys.all, params],
    queryFn: () => getUsers(params),
    ...options,
  });

export const me = async () => {
  const { data } = await api.get<IUser>('/users/me');
  return data;
};

export const useCurrentUser = (
  options?: Omit<UseQueryOptions<IUser>, 'queryKey' | 'queryFn'>,
) =>
  useQuery({
    queryKey: userKeys.me(),
    queryFn: me,
    retry: false,
    staleTime: 5 * 60 * 1000,
    ...options,
  });

export const updateUser = async ({
  id,
  body,
}: {
  id: string;
  body: IUpdateUserRequest;
}) => {
  const { data } = await api.patch<IUser>(`/users/${id}`, body);
  return data;
};

export const useUpdateUser = (
  options?: UseMutationOptions<
    IUser,
    unknown,
    { id: string; body: IUpdateUserRequest }
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    ...options,
    onSuccess: async (...args) => {
      const [updated] = args;
      const current = queryClient.getQueryData<IUser>(userKeys.me());

      if (current?.id === updated.id) {
        queryClient.setQueryData(userKeys.me(), updated);
      }

      await options?.onSuccess?.(...args);
    },
  });
};

export const changePassword = async (body: IChangePasswordRequest) => {
  const { data } = await api.put('/users/me/password', body);
  return data;
};

export const useChangePassword = (
  options?: UseMutationOptions<void, unknown, IChangePasswordRequest>,
) => useMutation({ mutationFn: changePassword, ...options });

export const deleteUser = async (id: string) => {
  await api.delete(`/users/${id}`);
};

export const useDeleteUser = (
  options?: UseMutationOptions<void, unknown, string>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    ...options,
    onSuccess: async (...args) => {
      await queryClient.invalidateQueries({ queryKey: userKeys.all });
      await options?.onSuccess?.(...args);
    },
  });
};

export const clearAccountData = async () => {
  await api.delete('/users/me/data');
};

export const useClearAccountData = (
  options?: UseMutationOptions<void, unknown, void>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clearAccountData,
    ...options,
    onSuccess: async (...args) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['transactions'] }),
        queryClient.invalidateQueries({ queryKey: ['goals'] }),
        queryClient.invalidateQueries({
          queryKey: ['transactions', 'balance'],
        }),
      ]);

      await options?.onSuccess?.(...args);
    },
  });
};
