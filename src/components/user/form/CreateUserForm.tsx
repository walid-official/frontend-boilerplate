'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { IUser } from '@/interfaces';
import { SelectRole } from '@/components/common';

// Define validation schema
const createUserSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  rolePermission: z.string().min(1, 'Role is required'),
});

type CreateUserFormData = z.infer<typeof createUserSchema>;

interface ICreateUserForm {
  onFinish?: (values: IUser) => Promise<void>;
  defaultValues?: Partial<IUser>;
}

export const CreateUserForm: React.FC<ICreateUserForm> = ({
  onFinish,
  defaultValues,
}) => {
  const form = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      id: defaultValues?.id || '',
      name: defaultValues?.name || '',
      rolePermission: defaultValues?.rolePermission || '',
    },
  });

  const onSubmit = async (data: CreateUserFormData) => {
    if (onFinish) {
      await onFinish(data as IUser);
    }
  };

  return (
    <div className='px-4 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-4xl overflow-hidden rounded-lg shadow-2xl'>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className='space-y-6 px-4 py-8 sm:px-6 lg:px-8'
          >
            {/* Hidden ID field */}
            <FormField
              control={form.control}
              name='id'
              render={({ field }) => <input type='hidden' {...field} />}
            />

            {/* Name field */}
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder='Enter name' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Role field */}
            <FormField
              control={form.control}
              name='rolePermission'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <SelectRole {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='flex w-full justify-center'>
              <Button
                type='submit'
                className='px-8 py-3 text-lg'
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};
