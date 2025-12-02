'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Cog, ChevronRight, LogOut } from 'lucide-react';
import { logout, useGetUser } from '@/apis';
import { LOGIN_PATH } from '@/constants';
import { isBangla } from '@/utils';
import Image from 'next/image';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export const ProfileDrawerOne: React.FC = () => {
  const { data } = useGetUser();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPath = pathname + searchParams.toString();
  const redirectPath = `${LOGIN_PATH}?redirect=${encodeURIComponent(
    currentPath
  )}`;

  const handleLogout = async () => {
    await logout();
    window.location.reload();
  };

  const menuItems = [
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: (
        <Cog className='text-paragraph dark:text-paragraph-dark mr-3 h-5 w-5' />
      ),
    },
  ];

  if (!data) {
    return (
      <Link href={redirectPath}>
        <button className='text-heading hover:bg-primary-600 dark:text-heading-dark flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 text-sm font-medium transition-colors duration-200'>
          Login <ChevronRight className='h-4 w-4' />
        </button>
      </Link>
    );
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className='bg-background-200 hover:bg-background-300 dark:bg-background-dark-200 dark:hover:bg-background-dark-300 flex items-center space-x-1 rounded-full p-1 transition-colors duration-200'>
          {data?.imageUrl ? (
            <Image
              src={data?.imageUrl}
              alt='User image'
              height={32}
              width={32}
              className='h-[24px] w-[24px] rounded-full object-cover md:h-[32px] md:w-[32px] lg:h-[40px] lg:w-[40px]'
            />
          ) : (
            <div className='bg-primary-400 flex h-[24px] w-[24px] items-center justify-center rounded-full md:h-[32px] md:w-[32px] lg:h-[40px] lg:w-[40px]'>
              <span
                className={`text-sm font-medium text-black dark:text-black ${
                  isBangla(data?.name) ? '!font-bangla' : ''
                }`}
              >
                {data?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <span
            className={`text-background-dark hidden pr-2 text-sm font-medium dark:text-background md:inline ${
              isBangla(data?.name) ? '!font-bangla' : ''
            }`}
          >
            {data?.name?.split(' ')[0]}
          </span>
        </button>
      </SheetTrigger>

      <SheetContent side='right' className='w-[300px] p-0'>
        <SheetHeader className='border-b px-4 py-3'>
          <SheetTitle>User Menu</SheetTitle>
        </SheetHeader>

        {/* Profile info */}
        <div className='px-4 py-2'>
          <p
            className={`text-heading dark:text-heading-dark text-sm font-medium ${
              isBangla(data?.name) ? '!font-bangla' : ''
            }`}
          >
            {data?.name}
          </p>
          <Link
            href={`/my-profile`}
            className='dark:text-primary-dark text-xs text-primary hover:underline'
            onClick={() => setOpen(false)}
          >
            View Profile
          </Link>
        </div>

        {/* Menu items */}
        <div className='dark:border-background-dark border-t border-background'>
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className='text-heading hover:bg-background-200 dark:text-heading-dark dark:hover:bg-background-dark-200 flex items-center px-4 py-2 text-sm'
              onClick={() => setOpen(false)}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>

        {/* Logout */}
        <div className='dark:border-background-dark border-t border-background'>
          <button
            onClick={handleLogout}
            className='text-danger hover:bg-background-200 dark:hover:bg-background-dark-300 flex w-full items-center px-4 py-2 text-sm'
          >
            <LogOut className='text-paragraph dark:text-paragraph-dark mr-3 h-5 w-5' />
            Log Out
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
