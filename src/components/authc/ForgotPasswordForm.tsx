'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Key, MoveLeft, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';

import { useResetUserPassword } from '@/apis';
import { HOME_PATH } from '@/constants';
import { handleErrorToast } from '@/utils';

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

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
});

export const ForgotPasswordForm: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');

  const [loading, setLoading] = useState(false);
  const resetPasswordMutation = useResetUserPassword();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setLoading(true);

      const res = await resetPasswordMutation.mutateAsync(values.email);

      toast.success(res.message || 'Reset link sent to your email');

      window.open('https://mail.google.com', '_blank');

    } catch (error: any) {
      handleErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        relative flex justify-center items-center min-h-screen 
        bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden
      "
    >
      {/* BACKGROUND DECORATIVE ELEMENTS */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-150px] right-[-200px] w-[600px] h-[600px] rounded-full 
            bg-gradient-to-br from-teal-400/20 via-emerald-400/15 to-cyan-400/20 
            blur-3xl animate-pulse" />

        <div className="absolute bottom-[-150px] left-[-200px] w-[600px] h-[600px] rounded-full 
            bg-gradient-to-br from-blue-400/20 via-teal-400/15 to-emerald-400/20 
            blur-3xl animate-pulse animation-delay-2000" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
            w-[500px] h-[500px] rounded-full 
            bg-gradient-to-br from-teal-300/10 via-cyan-300/10 to-blue-300/10 
            blur-3xl animate-pulse animation-delay-4000" />

        {/* Grid Overlay */}
        <div className="absolute inset-0 
          bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),
               linear-gradient(to_bottom,#80808012_1px,transparent_1px)] 
          bg-[size:24px_24px]" />

        {/* Sparkles */}
        <div className="absolute top-20 left-20 text-teal-400/20 animate-bounce">
          <Sparkles className="w-8 h-8" />
        </div>

        <div className="absolute bottom-32 right-32 text-emerald-400/20 animate-bounce animation-delay-1000">
          <Sparkles className="w-6 h-6" />
        </div>
      </div>

      {/* MAIN CARD */}
      <div
        className="
          relative w-full max-w-md rounded-3xl 
          bg-white/20 backdrop-blur-2xl shadow-2xl 
          border border-white/30 p-10
        "
      >
        {/* Glow Aqua Ring */}
        <div className="absolute inset-0 -z-10 rounded-3xl 
            bg-gradient-to-br from-teal-500/40 to-cyan-300/40 blur-2xl" />

        {/* Header Section */}
        <div className="flex flex-col items-center space-y-4 text-center mb-6">

          {/* Icon */}
          <div className="mx-auto w-16 h-16 rounded-full 
              bg-white/30 backdrop-blur-xl flex items-center justify-center shadow-lg">
            <Key className="h-8 w-8 text-black" />
          </div>

          <h2 className="text-3xl font-extrabold text-black drop-shadow-lg">
            Forgot Password
          </h2>

          <p className="text-black/80 text-sm max-w-sm">
            Enter your email address and we will send a password reset link.
          </p>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

            {/* Email Field */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-black font-semibold">Email</FormLabel>

                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      autoComplete="email"
                      className="
                        bg-white/40 border border-white/40 text-black 
                        placeholder-black/40 focus:bg-white/70 
                        focus:border-teal-300 transition-all
                      "
                      {...field}
                    />
                  </FormControl>

                  <FormMessage className="text-red-500" />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="
                w-full h-12 rounded-xl font-semibold text-white text-lg
                bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600
                hover:from-teal-600 hover:via-emerald-600 hover:to-teal-700
                shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 
                transform hover:scale-[1.02] active:scale-[0.98]
                transition-all duration-300
              "
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </Button>

          </form>
        </Form>

        {/* Back to Signin */}
        <a
          href={`/signin?redirect=${encodeURIComponent(redirect || HOME_PATH)}`}
          className="
            mt-6 flex items-center justify-center 
            text-sm font-medium text-black hover:underline
          "
        >
          <MoveLeft className="mr-1 h-4 w-4" />
          Back to sign in
        </a>
      </div>
    </div>
  );
};
