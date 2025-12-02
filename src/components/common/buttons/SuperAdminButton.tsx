'use client';
import React from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { useGetUser } from '@/apis';

type SuperAdminButtonProps = ButtonProps;
export const SuperAdminButton: React.FC<SuperAdminButtonProps> = (
  { className, ...props },
  ref
) => {
  const { data } = useGetUser();
  if (data?.rolePermission === 'superadmin') {
    return (
      <Button
        className={`flex items-center gap-1 ${className ?? ''}`}
        {...props}
        ref={ref}
      />
    );
  }
  return <></>;
};
