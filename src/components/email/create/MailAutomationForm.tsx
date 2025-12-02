'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import { useGetMailAutomationPlaceholders } from '@/apis';
import { AppRichTextInput, SelectMailAutomation } from '@/components/common';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Define the form schema with zod
const mailAutomationSchema = z.object({
  id: z.string().optional(),
  resourceName: z.string().min(1, 'Please select a resource name'),
  name: z.string().min(1, 'Please select automation name'),
  subjectContent: z.string().min(1, 'Please enter email subject'),
  bodyContent: z.string().min(1, 'Please enter description'),
});

type MailAutomationFormValues = z.infer<typeof mailAutomationSchema>;

interface MailBlueprintFormProps {
  onFinish?: (values: MailAutomationFormValues) => Promise<void>;
  isEditing?: boolean;
  defaultValues?: Partial<MailAutomationFormValues>;
}

export const MailAutomationForm: React.FC<MailBlueprintFormProps> = ({
  onFinish,
  isEditing = false,
  defaultValues = {},
}) => {
  const [focusedField, setFocusedField] = useState<string | undefined>();

  const form = useForm<MailAutomationFormValues>({
    resolver: zodResolver(mailAutomationSchema),
    defaultValues: {
      resourceName: '',
      name: '',
      subjectContent: '',
      bodyContent: '',
      ...defaultValues,
    },
  });

  const { watch, setValue } = form;
  const resource = watch('resourceName');
  const automationName = watch('name');

  const { data: placeholders } = useGetMailAutomationPlaceholders(resource);

  const handlePlaceholderClick = (placeholder: string) => {
    if (focusedField === 'body') {
      const currentBody = form.getValues('bodyContent') || '';
      const updatedBody = currentBody + `{{${placeholder}}}`;
      setValue('bodyContent', updatedBody, { shouldValidate: true });
    } else if (focusedField === 'subject') {
      const currentSubject = form.getValues('subjectContent') || '';
      const updatedSubject = currentSubject + `{{${placeholder}}}`;
      setValue('subjectContent', updatedSubject, { shouldValidate: true });
    }
  };

  const onSubmit = async (values: MailAutomationFormValues) => {
    if (onFinish) {
      await onFinish(values);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='dark:bg-background-dark-200 mx-auto mt-6 max-w-2xl space-y-6 rounded-xl bg-white p-6 shadow-sm'
      >
        {/* Hidden ID field */}
        <input type='hidden' {...form.register('id')} />

        {/* Resource Name */}
        <FormField
          control={form.control}
          name='resourceName'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-sm font-medium text-gray-700 dark:text-gray-200'>
                Resource Name
              </FormLabel>
              <FormControl>
                <Select
                  value={field.value}
                  onValueChange={(value) => {
                    field.onChange(value);
                    setValue('name', '', { shouldValidate: true });
                  }}
                >
                  <SelectTrigger className='focus:ring-primary-500 dark:focus:ring-primary-dark-500 w-full rounded-md border border-gray-300 bg-white text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100'>
                    <SelectValue placeholder='Select resource' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='promotion'>Promotion</SelectItem>
                    <SelectItem value='transactional'>Transactional</SelectItem>
                    <SelectItem value='notification'>Notification</SelectItem>
                    {/* Add more options as needed */}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage className='text-sm text-red-500 dark:text-red-400' />
            </FormItem>
          )}
        />

        {/* Automation Name */}
        {resource && (
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='text-sm font-medium text-gray-700 dark:text-gray-200'>
                  Automation Name
                </FormLabel>
                <FormControl>
                  {resource === 'promotion' ? (
                    <Input
                      {...field}
                      placeholder='Enter automation name'
                      className='focus:ring-primary-500 dark:focus:ring-primary-dark-500 h-10 w-full rounded-md border border-gray-300 bg-white text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100'
                    />
                  ) : (
                    <SelectMailAutomation
                      resource={resource}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                </FormControl>
                <FormMessage className='text-sm text-red-500 dark:text-red-400' />
              </FormItem>
            )}
          />
        )}

        {isEditing ? (
          <div className='text-center text-gray-600 dark:text-gray-300'>
            Editing
          </div>
        ) : (
          <>
            {automationName && (
              <>
                {/* Placeholders */}
                {placeholders?.length > 0 && (
                  <div>
                    <div className='mb-2 text-sm font-medium text-gray-700 dark:text-gray-200'>
                      Placeholders
                    </div>
                    <div className='flex flex-wrap gap-2'>
                      {placeholders.map(
                        (placeholder: string, index: number) => (
                          <Button
                            key={index}
                            variant='outline'
                            size='sm'
                            onClick={() => handlePlaceholderClick(placeholder)}
                            className='dark:text-primary-dark hover:bg-primary-50 dark:hover:bg-primary-dark-800 border-gray-300 text-sm text-primary dark:border-gray-600'
                          >
                            {placeholder}
                          </Button>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Email Subject */}
                <FormField
                  control={form.control}
                  name='subjectContent'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className='text-sm font-medium text-gray-700 dark:text-gray-200'>
                        Email Subject
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder='Subject'
                          onFocus={() => setFocusedField('subject')}
                          className='focus:ring-primary-500 dark:focus:ring-primary-dark-500 h-10 w-full rounded-md border border-gray-300 bg-white text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100'
                        />
                      </FormControl>
                      <FormMessage className='text-sm text-red-500 dark:text-red-400' />
                    </FormItem>
                  )}
                />

                {/* Email Body */}
                <FormField
                  control={form.control}
                  name='bodyContent'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className='text-sm font-medium text-gray-700 dark:text-gray-200'>
                        Email Body
                      </FormLabel>
                      <FormControl>
                        <AppRichTextInput
                          placeholder='Enter description'
                          onFocus={() => setFocusedField('body')}
                          value={field.value}
                          onChange={(value) => field.onChange(value)}
                        />
                      </FormControl>
                      <FormMessage className='text-sm text-red-500 dark:text-red-400' />
                    </FormItem>
                  )}
                />
              </>
            )}
          </>
        )}

        {/* Submit Button */}
        <div className='mt-8 flex w-full justify-center'>
          <Button
            type='submit'
            className='hover:bg-primary-600 dark:bg-primary-dark dark:hover:bg-primary-dark-600 rounded-md bg-primary px-6 py-2 font-medium text-white transition'
          >
            {isEditing ? 'Edit' : 'Save'} Automation
          </Button>
        </div>
      </form>
    </Form>
  );
};
