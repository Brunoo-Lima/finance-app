'use client';

import { IUser } from '@/@types';
import { useLogin, useLogout, useRegister } from '@/api/auth';
import { useCurrentUser, useDeleteUser } from '@/api/user';
import { getErrorMessage } from '@/utils/error-get-message';
import { useRouter } from 'next/navigation';
import { createContext, useCallback, useMemo, useState } from 'react';

interface IAuthContextData {
  login: (
    email: string,
    password: string,
    isRemember: boolean,
  ) => Promise<void>;
  logout: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  deleteUser: () => void;
  isLoading: boolean;
  isSubmitting: boolean;
  isAuthenticated: boolean;
  user: IUser | null;
  error: string | null;
}

export const AuthContext = createContext<IAuthContextData | undefined>(
  undefined,
);

interface IAuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: IAuthProviderProps) => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  // me() deve retornar null em 401, em vez de lançar
  const { data: user = null, isPending } = useCurrentUser();
  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const logoutMutation = useLogout();
  const deleteMutation = useDeleteUser();

  const login = useCallback(
    async (email: string, password: string, _isRemember: boolean) => {
      setError(null);

      try {
        await loginMutation.mutateAsync({
          email,
          password,
        });

        router.replace('/dashboard');
      } catch (error) {
        const message = getErrorMessage(error);
        setError(message);
        throw error;
      }
    },
    [loginMutation, router],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      setError(null);

      try {
        await registerMutation.mutateAsync({
          name,
          email,
          password,
        });
        router.replace('/dashboard');
      } catch (error) {
        const message = getErrorMessage(error);
        setError(message);
        throw error;
      }
    },
    [registerMutation, router],
  );

  const logout = useCallback(async () => {
    try {
      await logoutMutation.mutateAsync();
    } finally {
      setError(null);
      router.push('/');
    }
  }, [logoutMutation, router]);

  const deleteUser = useCallback(async () => {
    try {
      if (!user) return;

      await deleteMutation.mutateAsync(user.id);
      router.replace('/');
    } catch (error) {
      const message = getErrorMessage(error);
      setError(message);
      throw error;
    }
  }, [deleteMutation, user, router]);

  const contextValue = useMemo<IAuthContextData>(
    () => ({
      login,
      logout,
      register,
      deleteUser,
      isLoading: isPending,
      isSubmitting:
        loginMutation.isPending ||
        registerMutation.isPending ||
        logoutMutation.isPending,
      isAuthenticated: Boolean(user),
      user,
      error,
    }),
    [
      login,
      logout,
      register,
      deleteUser,
      isPending,
      user,
      error,
      loginMutation.isPending,
      registerMutation.isPending,
      logoutMutation.isPending,
    ],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
