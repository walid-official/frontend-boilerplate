'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

type TableBooleanFilterProps = {
  value?: boolean | null;
  onChange?: (value: boolean | null | '') => void;
};

export const TableBooleanFilter: React.FC<TableBooleanFilterProps> = ({
  value = null,
  onChange,
}) => {
  const handleSelect = (val: boolean | null | '') => {
    onChange?.(val);
  };

  // const getVariant = (buttonValue: boolean | null | '') => {
  //   return value === buttonValue ? 'default' : 'outline';
  // };

  return (
    <div className='m-1 flex flex-col gap-1'>
      <Button
        variant={value === true ? 'default' : 'outline'}
        onClick={() => handleSelect(true)}
      >
        Yes
      </Button>
      <Button
        variant={value === false ? 'default' : 'outline'}
        onClick={() => handleSelect(false)}
      >
        No
      </Button>
      <Button
        variant={value === null ? 'default' : 'outline'}
        onClick={() => handleSelect('')}
      >
        Clear
      </Button>
    </div>
  );
};
