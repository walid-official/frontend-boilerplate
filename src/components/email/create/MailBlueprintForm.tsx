'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { IMailBlueprint } from '@/interfaces';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { AppRichTextInput } from '@/components/common';
import { useGetMailAutomationPlaceholders } from '@/apis';

interface MailBlueprintFormProps {
  defaultValues?: IMailBlueprint;
  onSubmit: (values: IMailBlueprint) => Promise<void>;
}

export const MailBlueprintForm: React.FC<MailBlueprintFormProps> = ({
  defaultValues,
  onSubmit,
}) => {
  const [focusedField, setFocusedField] = useState<'subject' | 'body'>();
  const form = useForm<IMailBlueprint>({
    defaultValues: defaultValues ?? {
      name: '',
      resourceName: '',
      subjectContent: '',
      bodyContent: '',
    },
  });

  const resource = form.watch('resourceName');
  const { data: placeholders } = useGetMailAutomationPlaceholders(resource);

  const handlePlaceholderClick = (placeholder: string) => {
    if (focusedField === 'body') {
      const updated =
        (form.getValues('bodyContent') || '') + `{{${placeholder}}}`;
      form.setValue('bodyContent', updated);
    } else if (focusedField === 'subject') {
      const updated =
        (form.getValues('subjectContent') || '') + `{{${placeholder}}}`;
      form.setValue('subjectContent', updated);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='mt-4 flex w-full flex-col gap-4'
      >
        <FormField
          control={form.control}
          name='name'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Template Name</FormLabel>
              <FormControl>
                <Input
                  placeholder='Enter template name'
                  {...field}
                  onFocus={() => setFocusedField(undefined)}
                  disabled={!!resource}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {placeholders?.length > 0 && (
          <div className='mb-2 flex flex-wrap gap-2'>
            {placeholders.map((ph: string, idx: number) => (
              <span
                key={idx}
                className='cursor-pointer text-primary hover:underline'
                onClick={() => handlePlaceholderClick(ph)}
              >
                {ph}
              </span>
            ))}
          </div>
        )}

        <FormField
          control={form.control}
          name='subjectContent'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Subject</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder='Subject'
                  onFocus={() => setFocusedField('subject')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='bodyContent'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Body</FormLabel>
              <FormControl>
                <AppRichTextInput
                  value={field.value}
                  onChange={field.onChange}
                  onFocus={() => setFocusedField('body')}
                  placeholder='Enter body content'
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='mt-4 flex justify-center'>
          <Button type='submit'>Save</Button>
        </div>
      </form>
    </Form>
  );
};
