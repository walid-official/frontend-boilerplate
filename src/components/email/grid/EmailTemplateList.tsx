'use client';

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Plus } from 'lucide-react';
import {
  useCreateMailBlueprint,
  useGetAllMailBlueprints,
  useUpdateMailBlueprint,
  useDeleteMailBlueprint,
} from '@/apis';
import { IMailBlueprint } from '@/interfaces';
import {
  EmptyState,
  TableTopButton,
  ViewModeToggle,
} from '@/components/common';
import { handleErrorToast } from '@/utils';
import { MailBlueprintCard } from '../cards';
import { MailBlueprintForm } from '../create';

import { Sheet, SheetContent } from '@/components/ui/sheet';

export const EmailTemplateList = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<IMailBlueprint | null>(
    null
  );

  const { data, isLoading, refetch } = useGetAllMailBlueprints();
  const createBlueprint = useCreateMailBlueprint();
  const updateBlueprint = useUpdateMailBlueprint();
  const deleteBlueprint = useDeleteMailBlueprint();

  const handleSubmit = async (values: IMailBlueprint) => {
    try {
      if (values.id) {
        await updateBlueprint.mutateAsync(values);
        toast.success('Template updated successfully');
      } else {
        await createBlueprint.mutateAsync(values);
        toast.success('Template created successfully');
      }
      await refetch();
      setIsSheetOpen(false);
      setEditingTemplate(null);
    } catch (error) {
      handleErrorToast(error);
    }
  };

  const handleEdit = (template: IMailBlueprint) => {
    setEditingTemplate(template);
    setIsSheetOpen(true);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await deleteBlueprint.mutateAsync(id);
      toast.success('Template deleted successfully');
      await refetch();
    } catch (error) {
      handleErrorToast(error);
    }
  };

  if (isLoading) {
    return (
      <div className='dark:bg-background-dark flex h-[50vh] items-center justify-center'>
        Loading...
      </div>
    );
  }

  return (
    <div className='dark:bg-background-dark bg-background p-4 transition-colors md:p-6'>
      <div className='mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <ViewModeToggle activeMode={viewMode} onViewModeChange={setViewMode} />
        <TableTopButton
          text='Add New Template'
          icon={<Plus />}
          onClick={() => setIsSheetOpen(true)}
        />
      </div>

      {data?.count === 0 ? (
        <EmptyState
          message='No Template Yet'
          description='Add first template'
        />
      ) : (
        <div
          className={`grid gap-4 ${
            viewMode === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1'
          }`}
        >
          {data?.data.map((template) => (
            <MailBlueprintCard
              key={template.id}
              blueprint={template}
              onEdit={() => handleEdit(template)}
              onDelete={() => handleDelete(template.id)}
            />
          ))}
        </div>
      )}

      {/* ShadCN Sheet for Form */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side='right' className='w-[1000px] p-6'>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-heading dark:text-heading-dark text-xl font-semibold'>
              {editingTemplate ? 'Edit Template' : 'Create New Template'}
            </h2>
          </div>
          <MailBlueprintForm
            defaultValues={editingTemplate || undefined}
            onSubmit={handleSubmit}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
};
