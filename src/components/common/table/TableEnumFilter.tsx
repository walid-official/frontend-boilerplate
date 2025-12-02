'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

type TableEnumFilterProps<T extends string | number> = {
  value?: any;
  onChange?: (value: T | null | '') => void;
  enumObj: Record<string, T>;
};

export function TableEnumFilter<T extends string | number>({
  value,
  onChange,
  enumObj,
}: TableEnumFilterProps<T>) {
  const enumValues = Object.values(enumObj).filter(
    (v) => typeof v === 'string' || typeof v === 'number'
  ) as T[];

  const handleSelect = (val: T | '' | null) => {
    onChange?.(val);
  };

  return (
    <div className='m-1 flex flex-col gap-2'>
      <div className='flex flex-wrap gap-2'>
        {enumValues.map((key) => (
          <Button
            key={String(key)}
            variant={value === key ? 'default' : 'outline'}
            onClick={() => handleSelect(key)}
          >
            {String(key)}
          </Button>
        ))}
        <Button
          variant={value === '' || value === null ? 'default' : 'outline'}
          onClick={() => handleSelect('')}
        >
          Clear
        </Button>
      </div>
    </div>
  );
}
