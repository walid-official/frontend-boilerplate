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
import { useGetMailCredentialOption } from '@/apis';

type Props = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export const SelectMailCredential: React.FC<Props> = ({
  value,
  onChange,
  placeholder = 'Select mail credential',
}) => {
  const { data: options, isLoading } = useGetMailCredentialOption();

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
