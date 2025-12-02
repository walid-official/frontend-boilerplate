'use client';

import React from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
// import { AppSidebar } from '@/components/layout/AppSidebar';
import { AdminNavbar } from '@/components/layout';
import { AppSidebar } from '@/components/layout/navbar/AppSidebar';

export const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className='flex flex-1 flex-col'>
        <AdminNavbar />
        <main className='min-h-screen w-full rounded-tl-[10px] p-4 md:p-6'>
          <SidebarTrigger className='mb-4 md:hidden' />
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
};
