'use client';

import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useGetMailBlueprintPromotionOption } from '@/apis';

type Props = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export const SelectMailBlueprintPromotion: React.FC<Props> = ({
  value,
  onChange,
  placeholder = 'Select promotion',
}) => {
  const { data: options, isLoading } = useGetMailBlueprintPromotionOption();

  return (
    <Select value={value} onValueChange={onChange} disabled={isLoading}>
      <SelectTrigger className='w-full'>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options?.map((opt: any) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
