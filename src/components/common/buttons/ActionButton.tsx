'use client';

import React from 'react';
import { Pencil, Eye, EyeOff, Trash2, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';

type ActionButtonProps = {
  children?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  size?: 'sm' | 'default' | 'lg' | 'icon';
  href?: string;
  tooltip?: string;
};

export const ActionButton: React.FC<ActionButtonProps> & {
  Edit: React.FC<ActionButtonProps>;
  Hide: React.FC<ActionButtonProps>;
  Unhide: React.FC<ActionButtonProps>;
  Delete: React.FC<ActionButtonProps>;
  Details: React.FC<ActionButtonProps>;
  SendMail: React.FC<ActionButtonProps>;
} = ({ children, onClick, disabled, size = 'sm', tooltip }) => {
  return (
    <>
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            ...(onClick !== undefined ? { onClick } : {}),
            ...(disabled !== undefined ? { disabled } : {}),
            ...(size !== undefined ? { size } : {}),
            ...(tooltip !== undefined ? { tooltip } : {}),
            key: index,
          });
        }
        return child;
      })}
    
    </>
  );
};

ActionButton.Edit = function EditButton({
  onClick,
  disabled,
  href,
  tooltip,
  size = 'sm',
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size={size}
            variant='ghost'
            disabled={disabled}
            onClick={(event: any) => {
              event.stopPropagation();
              onClick && onClick();
            }}
            asChild={!!href}
          >
            {href ? (
              <a href={href}>
                <Pencil className='dark:text-primary-400 text-primary hover:scale-105' />
              </a>
            ) : (
              <Pencil className='dark:text-primary-400 text-primary hover:scale-105' />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{tooltip ?? 'Edit'}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

ActionButton.Hide = function HideButton({ onClick, disabled, size = 'sm' }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                size={size}
                variant='ghost'
                disabled={disabled}
                onClick={(event: any) => {
                  event.stopPropagation();
                }}
              >
                <Eye className='dark:text-primary-400 text-primary hover:scale-105' />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Warning!!!!</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure to hide?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={(event: any) => {
                    event.stopPropagation();
                    onClick && onClick();
                  }}
                >
                  Yes
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </TooltipTrigger>
        <TooltipContent>Hide</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

ActionButton.Unhide = function UnhideButton({
  onClick,
  disabled,
  size = 'sm',
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                size={size}
                variant='ghost'
                disabled={disabled}
                onClick={(event: any) => {
                  event.stopPropagation();
                }}
              >
                <EyeOff className='dark:text-primary-400 text-primary hover:scale-105' />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Warning!!!!</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure to unhide?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={(event: any) => {
                    event.stopPropagation();
                    onClick && onClick();
                  }}
                >
                  Yes
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </TooltipTrigger>
        <TooltipContent>Unhide</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

ActionButton.Delete = function DeleteButton({
  onClick,
  disabled,
  size = 'sm',
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                size={size}
                variant='ghost'
                disabled={disabled}
                onClick={(event: any) => {
                  event.stopPropagation();
                }}
              >
                <Trash2 className='text-red-600 hover:scale-105' />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Warning!!!!</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure to delete?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className='bg-red-600 hover:bg-red-700'
                  onClick={(event: any) => {
                    event.stopPropagation();
                    onClick && onClick();
                  }}
                >
                  Yes
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </TooltipTrigger>
        <TooltipContent>Delete</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

ActionButton.Details = function DetailsButton({ disabled, href, size = 'sm' }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size={size}
            variant='ghost'
            disabled={disabled}
            asChild={!!href}
            onClick={(event: any) => {
              event.stopPropagation();
            }}
          >
            {href ? (
              <a href={href}>
                <Eye className='dark:text-primary-400 text-primary hover:scale-105' />
              </a>
            ) : (
              <Eye className='dark:text-primary-400 text-primary hover:scale-105' />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Details</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

ActionButton.SendMail = function SendMailButton({ onClick, tooltip }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size='default'
            variant='ghost'
            onClick={(event: any) => {
              event.stopPropagation();
              onClick && onClick();
            }}
          >
            <Mail className='dark:text-primary-400 text-primary hover:scale-105' />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{tooltip ?? 'Send Mail'}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

ActionButton.displayName = 'ActionButton';
