'use client';

import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Props = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export const SelectMailReceiver: React.FC<Props> = ({
  value,
  onChange,
  placeholder = 'Select receiver',
}) => {
  const options = [{ value: 'all', label: 'All' }];

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className='w-full'>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
