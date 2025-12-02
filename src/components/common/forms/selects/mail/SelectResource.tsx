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
import { useGetResourceOptions } from '@/apis';

type Props = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export const SelectResource: React.FC<Props> = ({
  value,
  onChange,
  placeholder = 'Select resource',
}) => {
  const { data: options, isLoading } = useGetResourceOptions();

  return (
    <Select value={value} onValueChange={onChange} disabled={isLoading}>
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
          {options?.map((opt: any) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      )}
    </Select>
  );
};
