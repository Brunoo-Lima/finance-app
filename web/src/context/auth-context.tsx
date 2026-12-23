'use client';

import { IUser } from '@/@types';
import { useLogin, useLogout, useRegister } from '@/api/auth';
import { useCurrentUser } from '@/api/user';
import { useRouter } from 'next/navigation';
import { createContext, useCallback, useMemo } from 'react';

interface IAuthContextData {
  login: (
    email: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<void>;
  logout: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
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

  const contextValue = useMemo<IAuthContextData>(
    () => ({
      login,
      logout,
      register,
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
