'use client';

import { signup, useIsLoggedInQuery } from '@/apis';
import { GoogleIcons } from '@/components/common/svg';
import { HOME_PATH } from '@/constants';
import { handleErrorToast } from '@/utils';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const formSchema = z
  .object({
    name: z.string().min(1, { message: 'Name is required' }),
    email: z.string().email({ message: 'Valid email is required' }),
    password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z
      .string()
      .min(1, { message: 'Confirm Password is required' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'The passwords do not match',
  });

type FormValues = z.infer<typeof formSchema>;

export const SignupForm: React.FC = () => {
  const router = useRouter();
  const { data: isloggedin } = useIsLoggedInQuery();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      // exclude confirmPassword before sending to API
      const payload = {
        name: values.name,
        email: values.email,
        password: values.password,
      };

      await signup(payload);
      toast.success(`An email sent to ${values.email}`);
      router.push(
        `/otp?email=${values.email}&t=new&redirect=${encodeURIComponent(
          redirect || HOME_PATH
        )}`
      );
    } catch (error: any) {
      handleErrorToast(error);
    }
  };

  useEffect(() => {
    if (isloggedin) {
      const redirectTo = redirect ? decodeURIComponent(redirect) : HOME_PATH;
      router.push(redirectTo);
    }
  }, [isloggedin, router, redirect]);

  return (
    <>
      {!isloggedin && (
        <div className='flex min-h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8'>
          <div className='rounded-md bg-white px-10 py-6 sm:mx-auto sm:w-full sm:max-w-sm'>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className='space-y-5'
              >
                <div className='mb-3 text-center'>
                  <Image
                    src='/logo.png'
                    alt='logo image'
                    height={35}
                    width={130}
                    className='mx-auto'
                  />
                  <h2 className='text-2xl font-semibold'>
                    Sign up for an Account
                  </h2>
                  <p className='text-sm text-gray-500'>
                    Create your account by filling out the information below
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder='Enter your name' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='email'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type='email'
                          placeholder='Enter your email'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='password'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type='password'
                          placeholder='Enter your password'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='confirmPassword'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input
                          type='password'
                          placeholder='Confirm your password'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type='submit' className='w-full'>
                  Sign Up
                </Button>
              </form>
            </Form>

            {/* Google Login */}
            <div className='relative mt-6 flex w-full items-center justify-center rounded-md border border-t'>
              <Link
                href='/signin'
                className='flex items-center gap-x-2 py-2 text-sm text-gray-500'
              >
                <GoogleIcons />
                Continue with Google
              </Link>
            </div>

            {/* Redirect to SignIn */}
            <p className='mt-4 text-center text-sm text-gray-700'>
              Already have an account?{' '}
              <Link
                href={`/signin?redirect=${encodeURIComponent(
                  redirect || HOME_PATH
                )}`}
                className='font-medium text-blue-600 hover:underline'
              >
                SignIn
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
};
