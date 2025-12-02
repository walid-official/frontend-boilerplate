'use client';

import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { useGetMailAutomationOptions } from '@/apis';

type Props = {
  resource: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export const SelectMailAutomation: React.FC<Props> = ({
  resource,
  value,
  onChange,
  placeholder = 'Select automation name',
}) => {
  const { data: options, isLoading } = useGetMailAutomationOptions(resource);

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className='w-full'>
        {isLoading ? (
          <span className='flex items-center gap-2 text-muted-foreground'>
            <Loader2 className='h-4 w-4 animate-spin' />
            Loading...
          </span>
        ) : (
          <SelectValue placeholder={placeholder} />
        )}
      </SelectTrigger>
      {!isLoading && (
        <SelectContent>
          {options?.map((opt: { label: string; value: string }) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      )}
    </Select>
  );
};
