'use client';
import React, { Fragment, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  useGetAllNotifications,
  useGetNotificationCount,
  useIsLoggedInQuery,
  useUpdateNotification,
} from '@/apis';
// import { useSocket } from '@/contexts';
import { INotification } from '@/interfaces';
import { NotificationButton } from './NotificationButton';
import dayjs from 'dayjs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

export const NotificationBar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const { data: isLoggedIn } = useIsLoggedInQuery();
  const { data, refetch } = useGetAllNotifications({
    query: {
      limit: 5,
    },
  });
  const { data: count, refetch: refetchCount } = useGetNotificationCount();
  const updateNotification = useUpdateNotification();

  const updateNotificationById = async (id: number) => {
    await updateNotification.mutateAsync({ id });
    await refetch();
    await refetchCount();
  };

  // const { socket } = useSocket();
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const asyncRefetch = async () => {
      await refetch();
    };
    asyncRefetch();
  }, [pathname, refetch]);

  // useEffect(() => {
  //   if (socket) {
  //     socket.on('message', async (message: string) => {
  //       console.log('Received message:', message);
  //       await refetch();
  //       if (audioRef.current) {
  //         audioRef.current.play();
  //       }
  //     });

  //     return () => {
  //       socket.off('message');
  //     };
  //   }
  // }, [socket, refetch]);

  const renderNotifications = (filter: string) => {
    if (!data || data.count === 0) {
      return (
        <div className='flex min-h-[200px] flex-col items-center justify-center'>
          No notifications
        </div>
      );
    }

    return data?.data
      ?.filter(
        (notification: INotification) =>
          filter === 'all' ||
          (filter === 'unread' && !notification.isRead) ||
          (filter === 'read' && notification.isRead)
      )
      .map((notification: INotification) => (
        <Fragment key={notification.id}>
          <div
            className={`${
              !notification.isRead
                ? 'bg-background-500 dark:bg-background-dark-500'
                : 'bg-background-100 dark:bg-background-dark-100'
            } mb-2 flex items-center justify-between rounded-md px-1 py-2`}
            onClick={() => updateNotificationById(notification.id)}
          >
            <Link href={`${notification.url}`}>
              <div className='flex items-center'>
                <div className='flex items-center'>
                  <Image
                    src='/logo.png'
                    alt='logo image'
                    height={35}
                    width={130}
                    className='bg-primary-500 mr-6 h-10 w-10 rounded-full object-cover'
                  />
                  <div>
                    <p className='font-semibold'>{notification.message}</p>
                    <p className='text-sm'>
                      {dayjs(notification.createdAt).format(
                        'MMM D, YYYY h:mm A'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </Fragment>
      ));
  };

  if (!isLoggedIn) return null;

  return (
    <div className='relative text-right'>
      <audio ref={audioRef} src='/notification.mp3' />

      <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
        <DropdownMenuTrigger asChild>
          <NotificationButton count={count} />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align='end'
          className='dark:bg-background-dark max-h-[360px] w-80 overflow-y-auto rounded-md bg-background p-3 shadow-lg ring-1'
        >
          <Tabs defaultValue='all' className='w-full'>
            <TabsList className='mb-3 grid grid-cols-3'>
              <TabsTrigger value='all'>All</TabsTrigger>
              <TabsTrigger value='unread'>Unread</TabsTrigger>
              <TabsTrigger value='read'>Read</TabsTrigger>
            </TabsList>

            <TabsContent value='all'>{renderNotifications('all')}</TabsContent>
            <TabsContent value='unread'>
              {renderNotifications('unread')}
            </TabsContent>
            <TabsContent value='read'>
              {renderNotifications('read')}
            </TabsContent>
          </Tabs>

          <div className='sticky bottom-0 mt-3'>
            <Link href='/notifications'>
              <Button className='w-full'>See all...</Button>
            </Link>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
