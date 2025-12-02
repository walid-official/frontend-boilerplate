'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { LOGIN_PATH, PUBLIC_PATHS } from '@/constants';
import { useGetUserRoleQuery } from '@/apis';
import { notFound } from 'next/navigation';
import { isRouteAllowed } from '@/utils';

export const RouteGuard = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  const currentPath =
    typeof window === 'undefined'
      ? ''
      : decodeURIComponent(window.location.pathname);

  // const { data: allowedRoutes } = useGetUserFrontendPermissions();
  // const { data: user, isLoading: userLoading } = useGetOptionalUser();

    const { isPending, error, data: role } = useGetUserRoleQuery();

    console.log('role:', role);
    const isPublicRoute = PUBLIC_PATHS.includes(currentPath);

  useEffect(() => {
    if (!role && !isPublicRoute && !isPending) {
      router.push(`${LOGIN_PATH}?redirect=${encodeURIComponent(currentPath)}`);
    }
  }, [role, isPublicRoute, currentPath, router]);

  if (isPublicRoute) {
    return <>{children}</>;
  }

  if (!role) {
    return null;
  }

  // if (
  //   (allowedRoutes?.length ?? 0) > 0 &&
  //   !isRouteAllowed(currentPath, allowedRoutes ?? [])
  // ) {
  //   return notFound();
  // }

  return <>{children}</>;
};
