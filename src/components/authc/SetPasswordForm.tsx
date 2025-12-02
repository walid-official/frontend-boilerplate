'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { Key, ArrowLeft, Sparkles } from 'lucide-react';

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useResetPasswordByToken } from '@/apis';

// ---------------------
// Validation Schema
// ---------------------
const formSchema = z.object({
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
});

// ---------------------
// MAIN COMPONENT
// ---------------------
export const SetPasswordForm: React.FC = () => {
  const router = useRouter();
  const params = useSearchParams();

  const token = params.get('token');
  const resetMutation = useResetPasswordByToken();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { newPassword: '' },
  });

  if (!token) {
    return (
      <div className="text-center text-red-600 mt-10">
        Invalid reset link. Token not found.
      </div>
    );
  }

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const res = await resetMutation.mutateAsync({
        token,
        newPassword: data.newPassword,
      });

      toast.success(res.message || 'Password updated successfully!');
      router.push('/signin');

    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Something went wrong');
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

        {/* Top Right Blob */}
        <div className="absolute top-[-150px] right-[-200px] w-[600px] h-[600px] 
            rounded-full bg-gradient-to-br from-teal-400/20 via-emerald-400/15 to-cyan-400/20 
            blur-3xl animate-pulse" />

        {/* Bottom Left Blob */}
        <div className="absolute bottom-[-150px] left-[-200px] w-[600px] h-[600px] 
            rounded-full bg-gradient-to-br from-blue-400/20 via-teal-400/15 to-emerald-400/20 
            blur-3xl animate-pulse animation-delay-2000" />

        {/* Center Blob */}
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
          bg-white/20 backdrop-blur-2xl shadow-2xl border border-white/30
          p-10
        "
      >
        {/* Glow Aqua Ring */}
        <div className="absolute inset-0 -z-10 rounded-3xl 
            bg-gradient-to-br from-teal-500/40 to-cyan-300/40 blur-2xl" />

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

            {/* Header */}
            <div className="flex flex-col items-center text-center space-y-4 mb-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-white/30 backdrop-blur-xl flex items-center justify-center shadow-lg">
                <Key className="h-8 w-8 text-black" />
              </div>

              <h2 className="text-3xl font-extrabold text-black drop-shadow-lg">
                Set New Password
              </h2>

              <p className="text-black/80 text-sm max-w-sm">
                Create a strong new password to secure your account.
              </p>
            </div>

            {/* Password Field */}
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-black font-semibold">New Password</FormLabel>

                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                      className="
                        bg-white/40 border border-white/40 text-black 
                        placeholder-black/40 focus:bg-white/70 
                        focus:border-teal-300 transition-all mt-2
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
              className="
                w-full h-12 rounded-xl font-semibold text-white text-lg
                bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600
                hover:from-teal-600 hover:via-emerald-600 hover:to-teal-700
                shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 
                transform hover:scale-[1.02] active:scale-[0.98]
                transition-all duration-300
              "
            >
              Set Password
            </Button>
          </form>
        </Form>

        {/* Back to Sign In */}
        <div className="mt-6 text-center">
          <Link
            href="/signin"
            className="
              flex items-center justify-center text-sm font-medium 
              text-black hover:underline
            "
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
};
