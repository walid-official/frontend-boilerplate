'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';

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

// import { ITemplate } from '@/interfaces';
import {
  useCreateTemplate,
  useGetTemplateById,
  useUpdateTemplate,
} from '@/apis';
import { handleErrorToast } from '@/utils';

//  Validation schema
const formSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
});

type FormValues = z.infer<typeof formSchema>;

interface ICreateTemplateForm {
  templateId?: string;
}

export const CreateTemplateFormId: React.FC<ICreateTemplateForm> = ({
  templateId,
}) => {
  const router = useRouter();

  const { data } = useGetTemplateById(templateId);
  const createTemplate = useCreateTemplate();
  const updateTemplate = useUpdateTemplate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: '',
      name: '',
    },
  });

  //  Prefill when API data comes in
  useEffect(() => {
    if (data) {
      form.reset(data);
    }
  }, [data, form]);

  const handleSubmit = async (values: FormValues) => {
    try {
      if (values.id) {
        await updateTemplate.mutateAsync(values);
        toast.success('Template updated successfully!');
      } else {
        const ret = await createTemplate.mutateAsync(values);
        toast.success('Template created successfully!');
        router.push(`/admin/template/create/${ret.id}`);
      }
    } catch (error: any) {
      handleErrorToast(error);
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
            {/* Hidden ID field */}
            <input type='hidden' {...form.register('id')} />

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
