'use client';

import React, { useRef } from 'react';
import { toast } from 'react-toastify';
import { UploadIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAccessToken } from '@/utils';

interface VideoUploaderProps {
  name: string;
  onChange?: (file: any) => void;
}

export const VideoUploader: React.FC<VideoUploaderProps> = ({
  name,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const token = getAccessToken();
  console.log(name);
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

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
    } catch (err) {
      console.error(err);
      toast.error(`${file.name} file upload failed`);
    }
  };

  return (
    <div className='h-48 overflow-hidden rounded-md border-2 border-dashed border-primary'>
      <div className='dark:bg-background-dark flex h-full w-full flex-col items-center justify-center gap-2 bg-background'>
        <div className='font-Inter text-gray4 text-[14px] font-semibold'>
          Upload Video
        </div>
        <div className='font-Inter text-gray3 text-center text-[12px] font-medium'>
          Supported files: mp4, blueray etc.
        </div>

        <input
          type='file'
          ref={inputRef}
          style={{ display: 'none' }}
          accept='video/*'
          onChange={handleFileChange}
        />

        <Button
          className='mt-2 flex items-center gap-2 rounded-[6px] bg-white text-gray-700 shadow-sm hover:bg-gray-100'
          onClick={() => inputRef.current?.click()}
        >
          <UploadIcon className='h-4 w-4' /> Browse files
        </Button>
      </div>
    </div>
  );
};
