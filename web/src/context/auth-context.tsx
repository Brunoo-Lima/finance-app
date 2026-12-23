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
    rememberMe: boolean,
  ) => Promise<void>;
  logout: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  deleteUser: () => void;
  isLoading: boolean;
  isSubmitting: boolean;
  isAuthenticated: boolean;
  user: IUser | null;
}

export const AuthContext = createContext<IAuthContextData | undefined>(
  undefined,
);

interface IAuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: IAuthProviderProps) => {
  const router = useRouter();

  // me() deve lancar null em 401
  const { data: user = null, isPending } = useCurrentUser();
  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const logoutMutation = useLogout();
  const deleteMutation = useDeleteUser();

  const login = useCallback(
    async (email: string, password: string, rememberMe: boolean) => {
      await loginMutation.mutateAsync({
        email,
        password,
        rememberMe,
      });

      router.replace('/dashboard');
    },
    [loginMutation, router],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      await registerMutation.mutateAsync({
        name,
        email,
        password,
      });
      router.replace('/dashboard');
    },
    [registerMutation, router],
  );

  const logout = useCallback(async () => {
    try {
      await logoutMutation.mutateAsync();
    } finally {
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
    }),
    [
      login,
      logout,
      register,
      deleteUser,
      isPending,
      user,
      loginMutation.isPending,
      registerMutation.isPending,
      logoutMutation.isPending,
    ],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
