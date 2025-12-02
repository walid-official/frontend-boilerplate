'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ChevronDown,
  CircleUserRound,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { logout, useGetUser } from '@/apis';
import { LOGIN_PATH } from '@/constants';
import { useAdminLayoutContext } from '@/contexts';
import { DarkModeToggle } from '@/components/common';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export const AdminNavbar = () => {
  const { drawer, setDrawer, navHeader } = useAdminLayoutContext();
  const { data } = useGetUser();
  const router = useRouter();
  const pathname = usePathname();
  const redirectPath = `${LOGIN_PATH}?redirect=${encodeURIComponent(pathname)}`;

  const handleLogout = async () => {
    await logout();
    router.push(redirectPath);
    window.location.reload();
  };

  return (
    <div className='sticky top-0 z-50 flex h-[60px] items-center justify-between border-b bg-background shadow-sm dark:border-gray-700 dark:bg-background md:h-[80px]'>
      {/* Left side */}
      <div className='flex items-center gap-3 px-2'>
        <SidebarTrigger className='hidden md:flex' />
        <Button
          variant='ghost'
          size='icon'
          className='md:hidden'
          onClick={() => setDrawer(!drawer)}
        >
          {!drawer ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
        <div className='hidden md:block'>
          <div className='font-Outfit text-[14px] font-semibold tracking-wide text-foreground md:text-[18px]'>
            {navHeader}
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className='mr-5 flex items-center gap-5'>
        {/* User Menu */}
        <div className='dark:bg-background-dark flex h-[40px] items-center rounded-md bg-background px-2'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className='flex cursor-pointer items-center gap-2'>
                <Avatar className='h-8 w-8'>
                  {data?.imageUrl ? (
                    <AvatarImage
                      src={`${process.env.NEXT_PUBLIC_BUCKET_URI}/${data?.imageUrl}`}
                      alt={data?.name ?? 'user'}
                    />
                  ) : (
                    <AvatarFallback>
                      <CircleUserRound className='h-5 w-5' />
                    </AvatarFallback>
                  )}
                </Avatar>
                <span className='hidden text-sm font-medium md:inline'>
                  {data?.name ?? (
                    <Link
                      href={redirectPath}
                      className='text-blue-500 dark:text-blue-400'
                    >
                      Login
                    </Link>
                  )}
                </span>
                {data && <ChevronDown className='h-4 w-4' />}
              </div>
            </DropdownMenuTrigger>
            {data && (
              <DropdownMenuContent align='end' className='w-40'>
                <DropdownMenuLabel>Menu</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    href='/admin/dashboard'
                    className='flex items-center gap-2'
                  >
                    <LayoutDashboard className='h-4 w-4' /> Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className='flex items-center gap-2 text-red-600'
                >
                  <LogOut className='h-4 w-4' /> Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            )}
          </DropdownMenu>
        </div>

        {/* Dark mode toggle */}
        <DarkModeToggle />
      </div>
    </div>
  );
};
