'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { CheckCircle, Plus, Search } from 'lucide-react';
import { DEFAULT_PAGE_SIZE } from '@/constants';

import {
  useCreateTemplate,
  useDeleteTemplate,
  useGetAllTemplates,
  useUpdateTemplate,
} from '@/apis';

import { ITemplate } from '@/interfaces';

import {
  ActionButton,
  TableTopButton,
  AppPagination,
  LogoLoader,
} from '@/components/common';
import { handleErrorToast } from '@/utils';
import { CreateTemplateForm } from '../form';
import { useForm } from 'react-hook-form';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export const TemplateList: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  //  RHF form
  const form = useForm<ITemplate>();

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

  const { data, isLoading, refetch } = useGetAllTemplates(query);
  const createTemplate = useCreateTemplate();
  const updateTemplate = useUpdateTemplate();
  const deleteTemplate = useDeleteTemplate();

  useEffect(() => {
    const newQuery: any = {};
    newQuery.page = parseInt(searchParams.get('pageno') || '1', 10);
    newQuery.limit = parseInt(
      searchParams.get('pagesize') || DEFAULT_PAGE_SIZE,
      10
    );

    const filterKeys = ['name'];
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

  // const updateFilter = useCallback(
  //   (key: string, value: any, isMulti: boolean = false) => {
  //     const params = new URLSearchParams(searchParams.toString());
  //     if (isMulti) {
  //       params.delete(key);
  //       if (Array.isArray(value)) {
  //         value.forEach((v) => v && v !== 'all' && params.append(key, v));
  //       } else if (value && value !== 'all') {
  //         params.append(key, value);
  //       }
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

  const handleSubmit = async (values: ITemplate) => {
    try {
      if (values.id) {
        await updateTemplate.mutateAsync(values);
        toast.success('Template updated successfully');
      } else {
        await createTemplate.mutateAsync(values);
        toast.success('Template created successfully');
      }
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
      await deleteTemplate.mutateAsync(id);
      toast.success('Template deleted successfully');
      await refetch();
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const onEdit = (template: ITemplate) => {
    form.reset(template);
    setIsEditing(true);
    setIsSheetOpen(true);
  };

  return (
    <div className='bg-background-100 dark:bg-background-dark-100 min-h-screen px-4 py-6 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-7xl'>
        <div className='flex w-full flex-row justify-between'>
          <div className='flex w-[50%] flex-row'>
            <TableTopButton text='Clear filter' onClick={resetFilters} />
          </div>
          <div className='flex w-full flex-row justify-end gap-x-1'>
            <TableTopButton
              text='যোগ করুন(modal)'
              icon={<Plus />}
              onClick={() => {
                setIsEditing(false);
                setIsSheetOpen(true);
              }}
            />
            <TableTopButton
              text='যোগ করুন'
              href='/admin/template/create'
              icon={<Plus />}
            />
          </div>
        </div>

        {isLoading ? (
          <LogoLoader />
        ) : (
          <div className='mt-[20px]'>
            <div className='mb-[55px] overflow-x-auto rounded-md border shadow-sm'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className='w-[60px]'>Sl</TableHead>
                    <TableHead>নাম</TableHead>
                    <TableHead className='w-[120px] text-right'>
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.data?.map((record, index) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        {(pageNo - 1) * pageSize + index + 1}
                      </TableCell>
                      <TableCell className='flex items-center gap-2'>
                        {record.name}
                        {getFilterValue('name') ? (
                          <CheckCircle className='h-4 w-4 text-green-500' />
                        ) : (
                          <Search className='h-4 w-4 text-gray-400' />
                        )}
                      </TableCell>
                      <TableCell className='flex justify-end gap-1'>
                        <ActionButton.Edit
                          href={`/admin/template/create/${record.id}`}
                        />
                        <ActionButton.Edit
                          tooltip='modal edit'
                          onClick={() => onEdit(record)}
                        />
                        <ActionButton.Delete
                          size='sm'
                          onClick={() => onDelete(record.id)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <AppPagination total={data?.count || 0} />
          </div>
        )}
      </div>

      {/*  ShadCN Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side='right' className='w-[600px]'>
          <SheetHeader>
            <SheetTitle>
              {isEditing ? 'Edit Template' : 'Create New Template'}
            </SheetTitle>
          </SheetHeader>
          <CreateTemplateForm onFinish={handleSubmit} />
        </SheetContent>
      </Sheet>
    </div>
  );
};
