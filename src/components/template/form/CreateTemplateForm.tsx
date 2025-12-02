'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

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

import { ITemplate } from '@/interfaces';

//  Validation schema with zod
const formSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
});

type FormValues = z.infer<typeof formSchema>;

interface ICreateTemplateForm {
  onFinish?: (values: ITemplate) => Promise<void>;
}

export const CreateTemplateForm: React.FC<ICreateTemplateForm> = ({
  onFinish,
}) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: '',
      name: '',
    },
  });

  const handleSubmit = async (values: FormValues) => {
    if (onFinish) {
      const template: ITemplate = {
        name: values.name,
        id: values.id,
      };
      await onFinish(template);
    }
  };

  return (
    <div className='min-h-screen px-4 py-6 sm:px-6 sm:py-12 lg:px-8'>
      <div className='mx-auto max-w-4xl overflow-hidden rounded-lg shadow-2xl'>
        <div className='px-4 py-6 sm:px-6 sm:py-8 lg:px-8'>
          <h2 className='text-center text-2xl font-extrabold sm:text-4xl'>
            আপনার তথ্য যোগ দিন
          </h2>
        </div>

        {/*  shadcn Form */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className='space-y-6 px-4 py-8 sm:px-6 lg:px-8'
          >
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>নাম</FormLabel>
                  <FormControl>
                    <Input placeholder='আপনার নাম লিখুন' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='flex justify-center'>
              <Button type='submit' size='lg' className='px-6 py-3 text-lg'>
                সাবমিট করুন
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};
