'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Plus, Search } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useCreateUser,
  useDeleteUser,
  useGetAllUsers,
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
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { DEFAULT_PAGE_SIZE } from '@/constants';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';

// Form schema
const formSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  rolePermission: z.string().min(1, 'Role is required'),
});

export const UserList = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchName, setSearchName] = useState('');
  const [searchEmail, setSearchEmail] = useState('');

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

  const { data, isLoading, refetch } = useGetAllUsers(query);

  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      rolePermission: '',
    },
  });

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
        newQuery[key] = value;
      }
    });

    setQuery(newQuery);
  }, [searchParams]);

  const updateFilter = useCallback(
    (key: string, value: any) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`?${params.toString()}`);
    },
    [searchParams, router]
  );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
    setSearchName('');
    setSearchEmail('');
  }, [router, pathname]);

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      if (values.id) {
        await updateUser.mutateAsync(values);
        toast.success('User updated successfully');
      } else {
        await createUser.mutateAsync(values);
        toast.success('User created successfully');
      }
      await refetch();
      setIsDrawerOpen(false);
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
    form.setValue('id', user.id);
    form.setValue('name', user.name);
    form.setValue('email', user.email);
    form.setValue('rolePermission', user.rolePermission);
    setIsEditing(true);
    setIsDrawerOpen(true);
  };

  return (
    <div className='min-h-screen bg-background px-4 py-6 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-6 flex w-full flex-row justify-between'>
          <div className='flex w-[50%] flex-row gap-4'>
            <div className='flex max-w-xs items-center rounded-md border'>
              <Search className='ml-2 h-4 w-4 text-muted-foreground' />
              <Input
                placeholder='Search by name'
                value={searchName}
                onChange={(e) => {
                  setSearchName(e.target.value);
                  updateFilter('name', e.target.value);
                }}
                className='border-0 focus:ring-0'
              />
            </div>
            <div className='flex max-w-xs items-center rounded-md border'>
              <Search className='ml-2 h-4 w-4 text-muted-foreground' />
              <Input
                placeholder='Search by email'
                value={searchEmail}
                onChange={(e) => {
                  setSearchEmail(e.target.value);
                  updateFilter('name', e.target.value);
                }}
                className='border-0 focus:ring-0'
              />
            </div>
            {/* <Input
              placeholder='Search by email'
              value={searchEmail}
              onChange={(e: any) => {
                setSearchEmail(e.target.value);
                updateFilter('email', e.target.value);
              }}
              className='max-w-xs'
              prefix={<Search className='h-4 w-4' />}
            /> */}
            <TableTopButton text='Clear filter' onClick={resetFilters} />
          </div>
          <TableTopButton
            text='Add new user'
            icon={<Plus />}
            onClick={() => {
              setIsEditing(false);
              setIsDrawerOpen(true);
              form.reset();
            }}
          />
        </div>
        {isLoading ? (
          <LogoLoader />
        ) : (
          <div className='mt-6'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className='w-[90px]'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data?.map((user: IUser) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.rolePermission}</TableCell>
                    <TableCell>
                      <div className='flex flex-row gap-1'>
                        <ActionButton.Edit onClick={() => onEdit(user)} />
                        <ActionButton.Delete
                          size='sm'
                          onClick={() => onDelete(user.id)}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <AppPagination total={data?.count || 0} />
          </div>
        )}
      </div>
      <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <DrawerContent className='sm:max-w-md'>
          <DrawerHeader>
            <DrawerTitle>
              {isEditing ? 'Edit User' : 'Create New User'}
            </DrawerTitle>
          </DrawerHeader>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className='space-y-6 p-6'
            >
              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='email'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} type='email' />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='rolePermission'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DrawerFooter>
                <Button type='submit'>Submit</Button>
                <Button
                  variant='outline'
                  onClick={() => {
                    setIsDrawerOpen(false);
                    form.reset();
                    setIsEditing(false);
                  }}
                >
                  Cancel
                </Button>
              </DrawerFooter>
            </form>
          </Form>
        </DrawerContent>
      </Drawer>
    </div>
  );
};
