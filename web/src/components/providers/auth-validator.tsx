'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useAuth } from '@/hooks/use-auth';
import Loading from '../ui/loading/loading';

const PUBLIC_ROUTES = ['/', '/recuperar-senha'];

const isPublicRoute = (pathname: string) =>
  PUBLIC_ROUTES.some(
    (route) =>
      pathname === route || (route !== '/' && pathname.startsWith(`${route}/`)),
  );

export const AuthValidator = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname() ?? '/';
  const router = useRouter();

  const redirectTo = isLoading
    ? null
    : !isAuthenticated && !isPublicRoute(pathname)
      ? '/'
      : isAuthenticated && pathname === '/'
        ? '/dashboard'
        : null;

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  if (isLoading || redirectTo) return <Loading size={32} />;

  return <>{children}</>;
};
