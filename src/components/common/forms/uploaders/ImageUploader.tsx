'use client';

import React, { useState } from 'react';
import { Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type ImageUploaderProps = {
  name: string;
  onChange?: (file: File) => void;
  value?: string;
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  name,
  onChange,
  value,
}) => {
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      setFileName(file.name);
      onChange && onChange(file);
    }
  };

  return (
    <div className='h-48 overflow-hidden rounded-md border-2 border-dashed border-primary'>
      <div className='dark:bg-background-dark flex h-full w-full flex-col items-center justify-center gap-2 bg-background'>
        <div className='font-Inter text-gray4 text-[14px] font-semibold'>
          Upload Image
        </div>
        <div className='font-Inter text-gray3 text-center text-[12px] font-medium'>
          Supported files: JPG, JPEG, PNG
        </div>

        <label htmlFor={`file-upload-${name}`}>
          <Button
            className='mt-2 flex items-center gap-2 rounded-[6px] border-none bg-white text-gray-700 shadow-sm hover:bg-gray-100'
            onClick={() =>
              document.getElementById(`file-upload-${name}`)?.click()
            }
          >
            <Paperclip className='h-4 w-4' /> Browse files
          </Button>
          <input
            id={`file-upload-${name}`}
            type='file'
            style={{ display: 'none' }}
            onChange={handleFileChange}
            accept='image/*'
          />
        </label>

        <TooltipProvider>
          {(fileName || value) && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className='mx-auto line-clamp-1 cursor-pointer text-sm text-gray-700'>
                  {fileName || value?.slice(46)}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <span>{fileName || value?.slice(46)}</span>
              </TooltipContent>
            </Tooltip>
          )}
        </TooltipProvider>
      </div>
    </div>
  );
};
