'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { DEFAULT_PAGE_SIZE } from '@/constants';
import {
  useCreateUser,
  useDeleteUser,
  useGetAllUsersForTenantAdmin,
  useUpdateUser,
} from '@/apis';
import { IUser } from '@/interfaces';
import {
  ActionButton,
  TableTopButton,
  LogoLoader,
  AppPagination,
} from '@/components/common';
import { handleErrorToast } from '@/utils';
import { CreateUserForm } from '../form';
import { useForm } from 'react-hook-form';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

export const UserListForTenantAdmin: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const form = useForm<IUser>();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const pageNo = parseInt(searchParams.get('pageno') || '1', 10);
  const pageSize = parseInt(
    searchParams.get('pagesize') || DEFAULT_PAGE_SIZE,
    10
  );

  const [query, setQuery] = useState<any>({
    page: pageNo,
    limit: pageSize,
    where: {},
  });

  const { data, isLoading, refetch } = useGetAllUsersForTenantAdmin(query);
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  useEffect(() => {
    const newQuery: any = {
      page: parseInt(searchParams.get('pageno') || '1', 10),
      limit: parseInt(searchParams.get('pagesize') || DEFAULT_PAGE_SIZE, 10),
    };

    const filterKeys = ['name', 'email'];
    filterKeys.forEach((key) => {
      const value = searchParams.get(key);
      if (value !== null) {
        if (key.startsWith('min') || key.startsWith('max')) {
          newQuery[key] = parseInt(value, 10);
        } else if (key.endsWith('After') || key.endsWith('Before')) {
          newQuery[key] = new Date(value).toISOString();
        } else if (key.startsWith('is') || key.startsWith('has')) {
          newQuery[key] = value === 'true';
        } else {
          newQuery[key] = value;
        }
      }
    });

    setQuery(newQuery);
  }, [searchParams]);

  // const getFilterValue = (key: string) => searchParams.get(key) || '';

  // const updateFilter = useCallback(
  //   (key: string, value: any, isMulti: boolean = false) => {
  //     const params = new URLSearchParams(searchParams.toString());
  //     if (isMulti) {
  //       params.delete(key);
  //       if (Array.isArray(value))
  //         value.forEach((v) => v && v !== 'all' && params.append(key, v));
  //       else if (value && value !== 'all') params.append(key, value);
  //     } else {
  //       value && value !== 'all' ? params.set(key, value) : params.delete(key);
  //     }
  //     router.push(`?${params.toString()}`);
  //   },
  //   [searchParams, router]
  // );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  const handleSubmit = async (values: IUser) => {
    try {
      if (values.id) await updateUser.mutateAsync(values);
      else await createUser.mutateAsync(values);

      toast.success(
        values.id ? 'User updated successfully' : 'User created successfully'
      );
      await refetch();
      setIsSheetOpen(false);
      setIsEditing(false);
      form.reset();
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const onDelete = async (id?: string) => {
    if (!id) return;
    try {
      await deleteUser.mutateAsync(id);
      toast.success('User deleted successfully');
      await refetch();
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const onEdit = (user: IUser) => {
    form.reset(user);
    setIsEditing(true);
    setIsSheetOpen(true);
  };

  return (
    <div className='bg-background-100 dark:bg-background-dark-100 min-h-screen px-4 py-6 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-4 flex justify-between'>
          <TableTopButton text='Clear filter' onClick={resetFilters} />
          <TableTopButton
            text='Add new user'
            icon={<Plus />}
            onClick={() => {
              setIsEditing(false);
              setIsSheetOpen(true);
            }}
          />
        </div>

        {isLoading ? (
          <LogoLoader />
        ) : (
          <div className='overflow-x-auto'>
            <table className='min-w-full divide-y divide-gray-200 rounded-md border shadow-sm dark:divide-gray-700'>
              <thead className='bg-gray-50 dark:bg-gray-800'>
                <tr>
                  <th className='px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Sl
                  </th>
                  <th className='px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Name
                  </th>
                  <th className='px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Email
                  </th>
                  <th className='px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Role
                  </th>
                  <th className='px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900'>
                {data?.data?.map((user, index) => (
                  <tr key={user.id}>
                    <td className='px-4 py-2'>
                      {(pageNo - 1) * pageSize + index + 1}
                    </td>
                    <td className='px-4 py-2'>{user.name}</td>
                    <td className='px-4 py-2'>{user.email}</td>
                    <td className='px-4 py-2'>{user.rolePermission}</td>
                    <td className='flex gap-1 px-4 py-2'>
                      <ActionButton.Edit onClick={() => onEdit(user)} />
                      <ActionButton.Delete
                        size='sm'
                        onClick={() => onDelete(user.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <AppPagination total={data?.count || 0} />
          </div>
        )}
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side='right' className='w-[600px]'>
          <SheetHeader>
            <SheetTitle>
              {isEditing ? 'Edit User' : 'Create New User'}
            </SheetTitle>
          </SheetHeader>
          <CreateUserForm onFinish={handleSubmit} />
        </SheetContent>
      </Sheet>
    </div>
  );
};
