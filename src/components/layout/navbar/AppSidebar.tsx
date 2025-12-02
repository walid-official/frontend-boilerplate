'use client';

import React from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { AdminMenu } from '@/components/layout';
import { useAdminLayoutContext } from '@/contexts';
import { cn } from '@/lib/utils';

export const AppSidebar = () => {
  const { resolvedTheme } = useTheme();
  const { collapsed } = useAdminLayoutContext();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className='flex h-[80px] w-full items-center justify-center border-b'>
          <Image
            src={resolvedTheme === 'dark' ? '/logo-white.png' : '/logo.png'}
            alt='Logo'
            width={100}
            height={40}
            className={cn(
              'object-contain transition-all duration-500',
              collapsed ? 'h-[40px] w-[40px]' : 'h-[48px] w-[96px]'
            )}
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <AdminMenu />
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className='p-4 text-center text-sm text-muted-foreground'>
          © {new Date().getFullYear()} Your App Name
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};
