'use client';

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { CircleCheck, Plus, Verified } from 'lucide-react';
import {
  useCreateMailCredential,
  useDeleteMailCredential,
  useGetAllMailCredentials,
  useSetDefaultMailCredential,
  useUpdateMailCredential,
} from '@/apis';
import { IMailCredential } from '@/interfaces';
import { ActionButton, EmptyState } from '@/components/common';
import { handleErrorToast } from '@/utils';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CreateEmailCredentialsForm } from '../create';

export const EmailCredentialsList = () => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingData, setEditingData] = useState<IMailCredential | null>(null);

  const { data, refetch } = useGetAllMailCredentials();
  const createMailCredential = useCreateMailCredential();
  const updateMailCredential = useUpdateMailCredential();
  const deleteMailCredential = useDeleteMailCredential();
  const setDefaultMailCredential = useSetDefaultMailCredential();

  const handleSubmit = async (values: IMailCredential) => {
    try {
      if (values._id) {
        await updateMailCredential.mutateAsync(values);
        toast.success('Mail Credential updated successfully');
      } else {
        await createMailCredential.mutateAsync(values);
        toast.success('Mail Credential created successfully');
      }
      await refetch();
      setIsSheetOpen(false);
      setEditingData(null);
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await deleteMailCredential.mutateAsync(id);
      toast.success('Mail Credential deleted successfully');
      await refetch();
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const handleSetDefault = async (id?: string) => {
    if (!id) return;
    try {
      await setDefaultMailCredential.mutateAsync(id);
      toast.success('Default Mail Credential set successfully');
      await refetch();
    } catch (error) {
      handleErrorToast(error);
    }
  };

  return (
    <div className='dark:bg-background-dark min-h-screen bg-background px-4 py-6 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-4 flex justify-end'>
          <Button
            className='flex items-center gap-2'
            onClick={() => {
              setEditingData(null);
              setIsSheetOpen(true);
            }}
          >
            <Plus className='h-4 w-4' />
            Add
          </Button>
        </div>

        {data?.count === 0 ? (
          <EmptyState
            message='No Mail Credential Yet'
            description='Add first mail credential'
          />
        ) : (
          <div className='overflow-x-auto'>
            <Table className='w-full rounded-md border'>
              <TableHeader>
                <TableRow>
                  <TableHead>Sl</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Host</TableHead>
                  <TableHead>Port</TableHead>
                  <TableHead>From email</TableHead>
                  <TableHead>User email</TableHead>
                  <TableHead>Password</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data?.map((record, idx) => (
                  <TableRow key={record._id}>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell className='flex items-center gap-2'>
                      {record?.isDefault && (
                        <Verified className='h-4 w-4 text-blue-400' />
                      )}
                      {record.transporterName}
                    </TableCell>
                    <TableCell>{record.smtpHost}</TableCell>
                    <TableCell>{record.smtpPort}</TableCell>
                    <TableCell>{record.smtpFrom}</TableCell>
                    <TableCell>{record.smtpUser}</TableCell>
                    <TableCell>{record.smtpPassword}</TableCell>
                    <TableCell className='flex gap-2'>
                      <ActionButton.Delete
                        size='sm'
                        onClick={() => handleDelete(record._id)}
                      />
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant='ghost'
                              size='icon'
                              disabled={record.isDefault}
                              onClick={() => handleSetDefault(record._id)}
                            >
                              <CircleCheck
                                className={`hover:scale-105 ${
                                  record.isDefault
                                    ? 'text-gray-400 dark:text-gray-600'
                                    : 'dark:text-primary-400 text-primary'
                                }`}
                              />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Set Default</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side='right' className='w-[600px] p-6'>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-heading dark:text-heading-dark text-xl font-semibold'>
              {editingData
                ? 'Edit Mail Credential'
                : 'Create New Mail Credential'}
            </h2>
            {/* <SheetClose asChild>
              <Button variant="ghost" size="icon">
                &times;
              </Button>
            </SheetClose> */}
          </div>
          <CreateEmailCredentialsForm
            defaultValues={editingData || undefined}
            onSubmit={handleSubmit}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
};
