'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu } from 'lucide-react';
import { DarkModeToggle } from '@/components/common';
import { ProfileDrawerOne } from './drawers';
import { NotificationBar } from './notification';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export const UserNavbarOne: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState('/');
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    const activeMenu = pathname.split('/')[1];
    setActiveMenu(activeMenu);
  }, [pathname]);

  const navigation = [{ name: 'Home', href: '/', key: '' }];

  return (
    <nav className='sticky top-0 z-20 mb-20 w-full'>
      <div className='bg-background-100 dark:bg-background-dark-100 fixed top-0 z-20 w-full shadow transition-all duration-300'>
        <div className='mx-auto max-w-7xl px-3'>
          <div className='flex h-20 items-center justify-between md:h-20'>
            {/* Left: Logo + Drawer Button */}
            <div className='flex items-center gap-2'>
              {/* Mobile Menu Button */}
              <div className='flex md:hidden'>
                <Sheet>
                  <SheetTrigger asChild>
                    <button className='text-paragraph hover:text-heading inline-flex items-center justify-center rounded-md p-2 hover:bg-gray-100'>
                      <span className='sr-only'>Open main menu</span>
                      <Menu className='h-6 w-6' aria-hidden='true' />
                    </button>
                  </SheetTrigger>
                  <SheetContent side='left' className='w-4/5 p-0'>
                    <SheetHeader className='border-b px-6 py-4'>
                      <SheetTitle>
                        <Image
                          src={
                            resolvedTheme === 'dark'
                              ? '/logo-white.png'
                              : '/logo.png'
                          }
                          alt='logo'
                          height={40}
                          width={100}
                          className='h-auto'
                        />
                      </SheetTitle>
                    </SheetHeader>
                    <div className='flex flex-col'>
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={`block px-6 py-4 text-base font-medium transition-colors duration-200 ${
                            activeMenu === item.key
                              ? 'bg-muted text-primary'
                              : 'text-heading dark:text-heading-dark hover:text-primary'
                          }`}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Logo */}
              <Link href={'/'} className='flex-shrink-0'>
                <Image
                  src={
                    resolvedTheme === 'dark' ? '/logo-white.png' : '/logo.png'
                  }
                  alt='logo'
                  height={500}
                  width={500}
                  className='h-auto max-w-16 md:max-w-24 lg:max-w-28'
                />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className='hidden md:flex md:space-x-4 lg:space-x-8'>
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`inline-flex items-center px-1 pt-1 font-medium transition-colors duration-200 md:text-xs lg:text-sm ${
                    activeMenu === item.key
                      ? 'border-primary-600 text-primary-600 border-b-2'
                      : 'text-heading dark:text-heading-dark hover:text-primary'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Right: Actions */}
            <div className='flex items-center space-x-2 lg:space-x-4'>
              <NotificationBar />
              <ProfileDrawerOne />
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
