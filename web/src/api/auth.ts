import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import { api } from './client';
import type {
  ILoginRequest,
  ILoginResponse,
  IRegisterRequest,
  IUser,
} from '@/@types';
import { userKeys } from './user';

export const register = async (body: IRegisterRequest) => {
  const { data } = await api.post<IUser>('/auth/register', body);
  return data;
};

export const useRegister = (
  options?: UseMutationOptions<IUser, unknown, IRegisterRequest>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: register,
    ...options,
    onSuccess: async (...args) => {
      const [data] = args;
      await queryClient.cancelQueries({ queryKey: userKeys.me() });
      queryClient.setQueryData(userKeys.me(), data);
      await options?.onSuccess?.(...args);
    },
  });
};

export const login = async (body: ILoginRequest) => {
  const { data } = await api.post<ILoginResponse>('/auth/login', body);
  return data;
};

export const useLogin = (
  options?: UseMutationOptions<ILoginResponse, unknown, ILoginRequest>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    ...options,
    onSuccess: async (...args) => {
      const [data] = args;

      await queryClient.cancelQueries({ queryKey: userKeys.me() });
      queryClient.setQueryData(userKeys.me(), data);

      await options?.onSuccess?.(...args);
    },
  });
};

export const logout = async () => {
  await api.post('/auth/logout');
};

export const useLogout = (
  options?: UseMutationOptions<void, unknown, void>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    ...options,
    onSuccess: async (...args) => {
      queryClient.clear();
      // recria o me como null para não disparar refetch 401 ao voltar pra tela pública
      queryClient.setQueryData<IUser | null>(userKeys.me(), null);
      await options?.onSuccess?.(...args);
    },
  });
};
