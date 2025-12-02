'use client';
import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';
import {
  useCreateUser,
  useDeleteUser,
  useGetAllUsersForSuperAdmin,
  useUpdateUser,
} from '@/apis';
import { IUser } from '@/interfaces';
import {
  ActionButton,
  TableTopButton,
  TableFilterSearch,
  LogoLoader,
  AppPagination,
  SuperAdminButton,
} from '@/components/common';
import { handleErrorToast } from '@/utils';
import { DEFAULT_PAGE_SIZE } from '@/constants';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { CreateUserForm } from '../form';

export const UserListForSuperAdmin = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [editedValue, setEditedValue] = useState<IUser>();
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const { data, isLoading, refetch } = useGetAllUsersForSuperAdmin(query);

  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  useEffect(() => {
    const newQuery: any = {};

    newQuery.page = parseInt(searchParams.get('pageno') || '1', 10);
    newQuery.limit = parseInt(
      searchParams.get('pagesize') || DEFAULT_PAGE_SIZE,
      10
    );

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

  const getFilterValue = (key: string) => searchParams.get(key) || '';

  const updateFilter = useCallback(
    (key: string, value: any, isMulti: boolean = false) => {
      const params = new URLSearchParams(searchParams.toString());

      if (isMulti) {
        params.delete(key);

        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v && v !== 'all') {
              params.append(key, v);
            }
          });
        } else if (value && value !== 'all') {
          params.append(key, value);
        }
      } else {
        if (value && value !== 'all') {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }

      router.push(`?${params.toString()}`);
    },
    [searchParams, router]
  );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  const handleSubmit = async (values: IUser) => {
    try {
      if (values.id) {
        await updateUser.mutateAsync(values);
        toast.success('User updated successfully');
      } else {
        await createUser.mutateAsync(values);
        toast.success('User created successfully');
      }
      await refetch();
      setEditedValue(undefined);
      setIsModalOpen(false);
      setIsEditing(false);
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
    setEditedValue(user);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDrawerOpenChange = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setEditedValue(undefined);
      setIsEditing(false);
    }
  };

  const FilterSection = () => (
    <div className='mb-4 flex flex-wrap gap-4 rounded-md border bg-white p-4 shadow-sm dark:bg-gray-900'>
      <div className='flex flex-col gap-1'>
        <label className='text-sm font-medium text-gray-700 dark:text-gray-300'>
          Filter by Name
        </label>
        <TableFilterSearch
          onSearch={(value) => updateFilter('name', value)}
          placeholder='Search by name'
          value={getFilterValue('name')}
        />
      </div>

      <div className='flex flex-col gap-1'>
        <label className='text-sm font-medium text-gray-700 dark:text-gray-300'>
          Filter by Email
        </label>

        <TableFilterSearch
          onSearch={(value) => updateFilter('email', value)}
          placeholder='Search by email'
          value={getFilterValue('email')}
        />
      </div>
    </div>
  );

  return (
    <div className='bg-background-100 dark:bg-background-dark-100 min-h-screen px-4 py-6 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-7xl'>
        <div className='flex w-full flex-row justify-between'>
          <div className='flex w-[50%] flex-row'>
            <TableTopButton text='Clear filter' onClick={resetFilters} />
          </div>
          <div className='flex w-full flex-row justify-end gap-x-1'>
            <TableTopButton
              text='Add new user'
              icon={<Plus />}
              onClick={() => {
                setIsEditing(false);
                setIsModalOpen(true);
              }}
            />
            <SuperAdminButton>
              <Link href={'/admin/user/all'}>View All</Link>
            </SuperAdminButton>
          </div>
        </div>
        <div className='mt-[20px]'>
          <FilterSection />
        </div>

        {isLoading ? (
          <LogoLoader />
        ) : (
          <div className='mt-[20px]'>
            <div className='mb-[55px] overflow-x-auto'>
              <div className='rounded-md border shadow-sm'>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className='w-[90px] text-right'>
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.data && data.data.length > 0 ? (
                      data.data.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className='font-medium'>
                            {user.name}
                          </TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>{user.rolePermission}</TableCell>
                          <TableCell className='text-right'>
                            <div className='flex flex-row justify-end gap-1'>
                              <ActionButton.Edit onClick={() => onEdit(user)} />
                              <ActionButton.Delete
                                size='sm'
                                onClick={() => onDelete(user.id)}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className='h-24 text-center'>
                          No users found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
            <AppPagination total={data?.count || 0} />
          </div>
        )}
      </div>

      <Sheet open={isModalOpen} onOpenChange={handleDrawerOpenChange}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className='text-xl font-semibold'>
              {isEditing ? 'Edit User' : 'Create New User'}
            </SheetTitle>
          </SheetHeader>
          <div className='p-4'>
            <CreateUserForm
              onFinish={handleSubmit}
              defaultValues={editedValue}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};
