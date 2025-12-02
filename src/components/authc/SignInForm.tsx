'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { HOME_PATH } from '@/constants';
import { handleErrorToast } from '@/utils';
import { useIsLoggedInQuery, useSigninUser } from '@/apis';

import { Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc'; 

const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().default(false).optional(),
});

type SignInFormData = z.infer<typeof signInSchema>;

export const SignInForm: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const { data: isLoggedIn } = useIsLoggedInQuery();
  const { mutateAsync: signinUser } = useSigninUser();

  const form = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  // Form Submit
  const onSubmit = async (data: SignInFormData) => {
    try {
      await signinUser(data);
      toast.success('Login successful');

      const redirectTo = redirect ? decodeURIComponent(redirect) : HOME_PATH;
      router.push(redirectTo);

    } catch (error: any) {
      if (error?.response?.data?.message === 'User not verified') {
        router.push(
          `/otp?email=${data.email}&t=new&redirect=${encodeURIComponent(
            redirect || HOME_PATH
          )}`
        );
        return;
      }
      handleErrorToast(error);
    }
  };

  // Auto redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      const redirectTo = redirect ? decodeURIComponent(redirect) : HOME_PATH;
      router.push(redirectTo);
    }
  }, [isLoggedIn, router, redirect]);

  const handleGoogleLogin = () => {
    window.open(`${process.env.NEXT_PUBLIC_APP_URL}/api/v1/auth/google`, '_self');
  };

  return (
    <>
      {isLoggedIn === false && (
        <div className="relative flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">

          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-[-150px] right-[-200px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-teal-400/20 via-emerald-400/15 to-cyan-400/20 blur-3xl animate-pulse" />
            <div className="absolute bottom-[-150px] left-[-200px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-400/20 via-teal-400/15 to-emerald-400/20 blur-3xl animate-pulse animation-delay-2000" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-teal-300/10 via-cyan-300/10 to-blue-300/10 blur-3xl animate-pulse animation-delay-4000" />

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Sparkles */}
            <div className="absolute top-20 left-20 text-teal-400/20 animate-bounce">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="absolute bottom-32 right-32 text-emerald-400/20 animate-bounce animation-delay-1000">
              <Sparkles className="w-6 h-6" />
            </div>
          </div>

          {/* LEFT IMAGE */}
          <div className="hidden lg:flex w-1/2 items-center justify-center p-12 relative z-10">
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-teal-400/20 rounded-3xl blur-2xl transform scale-110" />

              <div className="relative bg-gradient-to-br from-white/80 to-teal-50/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
                <Image
                  src="/reading-guy.png"
                  alt="Student Reading"
                  width={550}
                  height={550}
                  className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — SIGN-IN CARD */}
          <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12 relative z-10">
            <div className="w-full max-w-md">
              <div className="relative group">
                
                {/* Glow */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-all duration-500" />

                {/* Card */}
                <div className="relative backdrop-blur-xl bg-white/80 border border-white/20 shadow-2xl rounded-3xl px-8 py-10 lg:px-10 lg:py-12">

                  {/* Logo */}
                  <div className="w-full flex flex-col items-center mb-8">
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-teal-400/20 rounded-full blur-xl" />
                      <Image
                        src="/logo.png"
                        width={160}
                        height={55}
                        alt="logo"
                        className="relative z-10"
                      />
                    </div>
                    <div className="text-center">
                      <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                        Welcome Back
                      </h1>
                      <p className="text-sm text-gray-600 mt-2">
                        Sign in to continue your journey
                      </p>
                    </div>
                  </div>

                  {/* FORM */}
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

                      {/* Email */}
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem className="space-y-2">
                            <FormLabel className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                              <Mail className="w-4 h-4 text-teal-500" /> Email
                            </FormLabel>
                            <FormControl>
                              <div className="relative group/input">
                                <Input
                                  {...field}
                                  type="email"
                                  placeholder="Enter your email"
                                  className="pl-12 h-12 rounded-xl text-black border-gray-200 bg-white/50 focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                                  onFocus={() => setFocusedField('email')}
                                  onBlur={() => setFocusedField(null)}
                                />
                                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${focusedField === 'email' ? 'text-teal-500' : 'text-gray-400'}`} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Password */}
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem className="space-y-2">
                            <FormLabel className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                              <Lock className="w-4 h-4 text-teal-500" /> Password
                            </FormLabel>
                            <FormControl>
                              <div className="relative group/input">
                                <Input
                                  {...field}
                                  type={showPassword ? 'text' : 'password'}
                                  placeholder="Enter your password"
                                  className="pl-12 pr-12 h-12 rounded-xl text-black border-gray-200 bg-white/50 focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                                  onFocus={() => setFocusedField('password')}
                                  onBlur={() => setFocusedField(null)}
                                />
                                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${focusedField === 'password' ? 'text-teal-500' : 'text-gray-400'}`} />

                                <button
                                  type="button"
                                  onClick={() => setShowPassword(!showPassword)}
                                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-teal-500 transition-colors"
                                >
                                  {showPassword ? <EyeOff /> : <Eye />}
                                </button>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Remember Me + Forgot */}
                      <div className="flex items-center justify-between pt-1">
                        <FormField
                          control={form.control}
                          name="rememberMe"
                          render={({ field }) => (
                            <FormItem className="flex items-center gap-3">
                              <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                              </FormControl>
                              <FormLabel className="text-sm text-gray-800 cursor-pointer">Remember me</FormLabel>
                            </FormItem>
                          )}
                        />

                        <button
                          onClick={() =>
                            router.push(
                              `/forgotpassword?redirect=${encodeURIComponent(redirect || HOME_PATH)}`
                            )
                          }
                          type="button"
                          className="text-sm text-teal-600 hover:underline"
                        >
                          Forgot Password?
                        </button>
                      </div>

                      {/* Sign-In Button */}
                      <Button
                        type="submit"
                        disabled={form.formState.isSubmitting}
                        className="w-full h-12 rounded-xl font-semibold text-white bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 hover:scale-[1.02] shadow-lg shadow-teal-500/30 transition-all"
                      >
                        {form.formState.isSubmitting ? 'Signing in…' : 'Sign In'}
                      </Button>

                      {/* Google Login */}
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleGoogleLogin}
                        className="w-full h-12 flex items-center justify-center gap-3 rounded-xl border-gray-300 bg-white text-gray-800 hover:bg-gray-100 hover:text-black"
                      >
                        <FcGoogle className="w-6 h-6" />
                        Continue with Google
                      </Button>
                    </form>
                  </Form>

                  {/* Signup Redirect */}
                  <div className="mt-8 text-center">
                    <p className="text-sm text-gray-700">
                      Don’t have an account?{' '}
                      <button
                        onClick={() => router.push('/signup')}
                        className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-600 hover:underline"
                      >
                        Create Account
                      </button>
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Animations */}
          <style jsx>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
            }
            .animate-float {
              animation: float 3s ease-in-out infinite;
            }
            .animation-delay-1000 { animation-delay: 1s; }
            .animation-delay-2000 { animation-delay: 2s; }
            .animation-delay-4000 { animation-delay: 4s; }
          `}</style>
        </div>
      )}
    </>
  );
};
