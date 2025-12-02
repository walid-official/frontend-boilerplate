'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { debounce } from '@/utils';

type TableFilterSearchProps = {
  onSearch: (value: string) => void;
  placeholder: string;
  value?: string;
};

export const TableFilterSearch: React.FC<TableFilterSearchProps> = ({
  onSearch,
  placeholder,
  value = '',
}) => {
  const [searchValue, setSearchValue] = useState<string>(value);

  // Use ref to store the debounced function so it doesn't change on every render
  const debouncedOnSearchRef = useRef(debounce(onSearch, 300));

  // Update the debounced function when onSearch changes
  useEffect(() => {
    debouncedOnSearchRef.current = debounce(onSearch, 300);
  }, [onSearch]);

  // Sync internal state with external value prop changes
  useEffect(() => {
    setSearchValue(value);
  }, [value]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value: inputValue } = e.target;
      setSearchValue(inputValue);
      debouncedOnSearchRef.current(inputValue);
    },
    []
  );

  const clearInput = useCallback(() => {
    if (searchValue !== '') {
      setSearchValue('');
      onSearch('');
    }
  }, [searchValue, onSearch]);

  return (
    <div className='relative'>
      <Search className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
      <Input
        value={searchValue}
        onChange={handleInputChange}
        placeholder={placeholder}
        className='border border-gray-300 pl-10 pr-10 dark:border-gray-600'
      />
      {searchValue && (
        <X
          size={16}
          className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
          onClick={clearInput}
        />
      )}
    </div>
  );
};
