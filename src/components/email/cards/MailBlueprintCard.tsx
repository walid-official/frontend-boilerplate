'use client';

import React from 'react';
import dayjs from 'dayjs';
import { CalendarIcon } from 'lucide-react';
import { IMailBlueprint } from '@/interfaces';
import { ActionButton, HtmlRenderer } from '@/components/common';

interface MailBlueprintCardProps {
  blueprint: IMailBlueprint;
  onEdit: () => void;
  onDelete: () => void;
}

export const MailBlueprintCard: React.FC<MailBlueprintCardProps> = ({
  blueprint,
  onEdit,
  onDelete,
}) => {
  return (
    <div className='border-primary-100 rounded-lg border p-4'>
      <div className='mb-2 flex items-start justify-between'>
        <h3 className='text-heading dark:text-heading-dark line-clamp-1 text-lg font-semibold'>
          {blueprint.name}
        </h3>
      </div>
      <div className='text-textColor dark:text-textColor-dark mb-2 line-clamp-1 text-sm'>
        {blueprint.resourceName}
      </div>
      <div className='text-paragraph dark:text-paragraph-dark mb-4'>
        <HtmlRenderer htmlString={blueprint.bodyContent} />
      </div>
      <div className='text-textColor dark:text-textColor-dark flex items-center justify-between text-sm'>
        <div className='flex items-center gap-1'>
          <CalendarIcon className='h-4 w-4' />
          <span>{dayjs(blueprint.createdAt).format('DD MMM, YYYY')}</span>
        </div>
        <div className='flex gap-2'>
          <ActionButton.Edit onClick={onEdit} />
          {!blueprint.resourceName && (
            <ActionButton.Delete onClick={onDelete} size='sm' />
          )}
        </div>
      </div>
    </div>
  );
};
