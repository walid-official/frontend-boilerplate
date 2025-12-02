'use client';
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Plus, Loader2 } from 'lucide-react';
import {
  useGetAllMailAutomations,
  useUpdateMailAutomation,
  useDeleteMailAutomation,
  useAddMailAutomationWithBlueprint,
} from '@/apis';
import {
  EmptyState,
  TableTopButton,
  ViewModeToggle,
} from '@/components/common';
import { IMailAutomation } from '@/interfaces';
import { handleErrorToast } from '@/utils';
import { MailAutomationCard } from '../cards';
import { MailAutomationForm } from '../create';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export const MailAutomationList = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState<
    Partial<IMailAutomation> | undefined
  >();

  const { data, isLoading, refetch } = useGetAllMailAutomations();
  const addMailAutomationWithBlueprint = useAddMailAutomationWithBlueprint();
  const updateMailAutomation = useUpdateMailAutomation();
  const deleteMailAutomation = useDeleteMailAutomation();

  const handleSubmit = async (values: any) => {
    try {
      if (values.id) {
        await updateMailAutomation.mutateAsync(values);
        toast.success('Automation updated successfully');
      } else {
        await addMailAutomationWithBlueprint.mutateAsync(values);
        toast.success('Automation created successfully');
      }
      await refetch();
      setIsDialogOpen(false);
      setIsEditing(false);
      setEditValues(undefined);
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const onDelete = async (id?: string) => {
    if (!id) return;
    try {
      await deleteMailAutomation.mutateAsync(id);
      toast.success('Automation deleted successfully');
      await refetch();
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const onEdit = (mailAutomation: IMailAutomation) => {
    setIsEditing(true);
    setEditValues(mailAutomation);
    setIsDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className='flex h-[50vh] items-center justify-center'>
        <Loader2 className='h-8 w-8 animate-spin text-primary' />
      </div>
    );
  }

  return (
    <div className='dark:bg-background-dark bg-background p-4 transition-colors duration-200 md:p-6'>
      {/* Top Controls */}
      <div className='mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center md:mb-8'>
        <ViewModeToggle activeMode={viewMode} onViewModeChange={setViewMode} />
        <div className='mt-2 flex w-full flex-row justify-end'>
          <TableTopButton
            text='Add New Automation'
            icon={<Plus />}
            onClick={() => {
              setIsEditing(false);
              setEditValues(undefined);
              setIsDialogOpen(true);
            }}
          />
        </div>
      </div>

      {/* Data List */}
      {data?.count === 0 ? (
        <EmptyState
          message={'No Automation Yet'}
          description={`Add first automation`}
        />
      ) : (
        <div
          className={`grid gap-4 ${
            viewMode === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1'
          }`}
        >
          {data?.data?.map((template) => (
            <MailAutomationCard
              key={template.id}
              automation={template}
              onEdit={() => onEdit(template)}
              onDelete={() => onDelete(template.id)}
            />
          ))}
        </div>
      )}

      {/* Drawer/Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='sm:max-w-2xl lg:max-w-3xl'>
          <DialogHeader>
            <DialogTitle className='text-xl font-semibold text-foreground'>
              {isEditing ? 'Edit Automation' : 'Create New Automation'}
            </DialogTitle>
          </DialogHeader>
          <MailAutomationForm
            onFinish={handleSubmit}
            isEditing={isEditing}
            defaultValues={editValues}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};
