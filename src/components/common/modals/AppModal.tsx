'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

type AppModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode | null;
  okText?: string;
  cancelText?: string;
  onOk?: () => void;
  onCancel?: () => void;
};

export const AppModal: React.FC<AppModalProps> = ({
  open,
  onOpenChange,
  title,
  children,
  footer,
  okText = 'Ok',
  cancelText = 'Cancel',
  onOk,
  onCancel,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-lg rounded-md p-4'>
        <DialogHeader>
          <DialogTitle className='text-center text-[16px] text-gray-700'>
            {title}
          </DialogTitle>
          <Separator className='my-2' />
        </DialogHeader>

        <div>{children}</div>

        <DialogFooter>
          {footer !== undefined ? (
            footer
          ) : footer !== null ? (
            <div className='flex w-full flex-row justify-end gap-3'>
              <Button size='lg' variant='default' onClick={onCancel}>
                {cancelText}
              </Button>
              <Button size='lg' variant='default' onClick={onOk}>
                {okText}
              </Button>
            </div>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
