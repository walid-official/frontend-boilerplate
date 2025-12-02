'use client';

import React, { useRef, useState } from 'react';
import NextImage from 'next/image';
import { toast } from 'react-toastify';
import { getAccessToken } from '@/utils';
import { Delete, UploadIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  onChange?: (value: any) => void;
  value?: string;
  recommendedHeight?: number;
  recommendedWidth?: number;
  forceSize?: boolean;
};

export const SingleImageUploader: React.FC<Props> = ({
  onChange,
  value,
  recommendedHeight,
  recommendedWidth,
  forceSize,
}) => {
  const token = getAccessToken();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>('');

  console.log(fileName);

  const handleRemoveImage = () => {
    onChange && onChange(undefined);
    setFileName('');
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = async () => {
      if (forceSize && recommendedHeight && recommendedWidth) {
        if (
          img.height !== recommendedHeight ||
          img.width !== recommendedWidth
        ) {
          toast.error(
            `Image must be ${recommendedHeight}x${recommendedWidth} pixels`
          );
          return;
        }
      }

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
        setFileName(file.name);
        onChange && onChange(data);
      } catch (err) {
        console.error(err);
        toast.error(`${file.name} file upload failed`);
      }
    };
  };

  return (
    <div className='dark:border-primary-dark h-48 overflow-hidden rounded-md border-2 border-dashed border-primary'>
      {value ? (
        <div className='group relative flex h-48 w-full justify-center'>
          <NextImage
            className='h-48 w-auto'
            src={`${process.env.NEXT_PUBLIC_BUCKET_URI}/${value}`}
            height={500}
            width={500}
            alt='image'
          />
          <div className='absolute inset-0 flex items-center justify-center bg-transparent group-hover:bg-black/50'>
            <Button
              variant='destructive'
              className='invisible group-hover:visible group-hover:text-white'
              onClick={handleRemoveImage}
            >
              <Delete />
            </Button>
          </div>
        </div>
      ) : (
        <div className='dark:bg-background-dark flex h-full w-full flex-col items-center justify-center gap-2 bg-background'>
          <div className='font-Inter text-gray4 text-[14px] font-semibold'>
            Upload Image
          </div>
          <div className='font-Inter text-gray3 text-center text-[12px] font-medium'>
            Supported files: JPG, JPEG, PNG
          </div>
          {recommendedHeight && recommendedWidth && (
            <div className='font-Inter text-gray3 text-[12px] font-medium'>
              Recommended size: {recommendedHeight}px (height) x{' '}
              {recommendedWidth}px (width)
            </div>
          )}

          <input
            type='file'
            ref={inputRef}
            style={{ display: 'none' }}
            accept='image/*'
            onChange={handleFileChange}
          />

          <Button
            className='mt-2 flex items-center gap-2 rounded-[6px] bg-background text-gray-700 shadow-sm hover:bg-gray-100'
            onClick={() => inputRef.current?.click()}
          >
            <UploadIcon className='h-4 w-4' /> Browse files
          </Button>
        </div>
      )}
    </div>
  );
};
