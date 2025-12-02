'use client';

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
import { Checkbox } from '@/components/ui/checkbox';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import { signin, useIsLoggedInQuery } from '@/apis';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const formSchema = z.object({
  email: z.string().email({ message: 'Valid email is required' }),
  password: z.string().min(1, { message: 'Password is required' }),
  rememberMe: z.boolean().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export const SignInForm: React.FC = () => {
  const router = useRouter();
  const { data: isloggedin } = useIsLoggedInQuery();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await signin(data);
      toast.success('Login successful');
      const redirectTo = redirect ? decodeURIComponent(redirect) : HOME_PATH;
      router.push(redirectTo);
    } catch (error: any) {
      if (error.response?.data?.message === 'User not verified') {
        router.push(
          `/otp?email=${data.email}&t=new&redirect=${encodeURIComponent(
            redirect || HOME_PATH
          )}`
        );
      }
      handleErrorToast(error);
      console.log(error);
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
      {isloggedin === false && (
        <div className='flex min-h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8'>
          <div className='rounded-md bg-white px-10 py-6 sm:mx-auto sm:w-full sm:max-w-sm'>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className='space-y-5'
              >
                <div>
                  <div className='mb-3 flex w-full flex-col content-center justify-center space-y-2'>
                    <Image
                      src='/logo.png'
                      alt='logo image'
                      height={35}
                      width={130}
                      className='mx-auto'
                    />
                    <h2 className='text-center text-2xl font-semibold'>
                      Sign in to your Account
                    </h2>
                    <p className='text-center text-sm text-gray-500'>
                      Use your email to log in to your account
                    </p>
                  </div>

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
                </div>

                <div>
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
                </div>

                <div className='flex items-center justify-between'>
                  <FormField
                    control={form.control}
                    name='rememberMe'
                    render={({ field }) => (
                      <FormItem className='flex flex-row items-start space-x-2 space-y-0'>
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormLabel className='font-normal text-gray-600'>
                          Remember me
                        </FormLabel>
                      </FormItem>
                    )}
                  />

                  <Link
                    className='text-blue-600 hover:underline'
                    href={`/forgotpassword?redirect=${encodeURIComponent(
                      redirect || HOME_PATH
                    )}`}
                  >
                    Forgot Password?
                  </Link>
                </div>

                <Button type='submit' className='w-full'>
                  Submit
                </Button>
              </form>
            </Form>

            <p className='mt-4 text-center text-sm text-gray-700'>
              Create an account{' '}
              <Link
                href={`/signup?redirect=${encodeURIComponent(
                  redirect || HOME_PATH
                )}`}
                className='font-medium text-blue-600 hover:underline'
              >
                Signup
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
};
