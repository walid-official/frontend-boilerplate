'use client';

import React, { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { getAccessToken } from '@/utils';
import { UploadIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface FileUploaderV2Props {
  onChange?: (file: string) => void;
  value?: string;
  accept?: string;
}

export const FileUploaderV2: React.FC<FileUploaderV2Props> = ({
  onChange,
  accept = 'application/pdf',
  value,
}) => {
  const token = getAccessToken();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    setFileName(file.name);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URI}/api/image/v2/upload`,
        {
          method: 'POST',
          body: formData,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error('Upload failed');

      const data = await res.json();
      toast.success(`${file.name} file uploaded successfully`);
      onChange && onChange(data);
    } catch (error) {
      console.error(error);
      toast.error(`${file.name} file upload failed`);
    }
  };

  return (
    <div className='h-48 overflow-hidden rounded-md border-2 border-dashed border-primary'>
      <div className='dark:bg-background-dark flex h-full w-full flex-col items-center justify-center gap-2 bg-background'>
        <div className='font-Inter text-gray4 text-[14px] font-semibold'>
          Upload PDF
        </div>

        <input
          type='file'
          ref={inputRef}
          style={{ display: 'none' }}
          accept={accept}
          onChange={handleFileChange}
        />

        <Button
          className='mt-2 flex items-center gap-2 rounded-[6px] bg-background text-gray-700 shadow-sm hover:bg-gray-100'
          onClick={() => inputRef.current?.click()}
        >
          <UploadIcon className='h-4 w-4' />
          Browse files
        </Button>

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
