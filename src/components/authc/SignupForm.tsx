'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthCreateUser } from '@/apis';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Mail, Lock, User, Phone, Eye, EyeOff, Sparkles, CheckCircle2 } from 'lucide-react';

const signUpSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phone: z.string().min(10, 'Phone number is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type SignUpFormData = z.infer<typeof signUpSchema>;

export const SignupForm = () => {
  const router = useRouter();
  const createUser = useAuthCreateUser();

  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const form = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: SignUpFormData) => {
    try {
      await createUser.mutateAsync({ ...values, role: 'admin' });

      toast.success('Account created successfully! Please verify your email.');

      localStorage.setItem('pending_verification_email', values.email);
      router.push(`/otp?email=${encodeURIComponent(values.email)}&t=register`);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="relative flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary Gradient Orbs */}
        <div className="absolute top-[-150px] right-[-200px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-teal-400/20 via-emerald-400/15 to-cyan-400/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-[-150px] left-[-200px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-400/20 via-teal-400/15 to-emerald-400/20 blur-3xl animate-pulse animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-teal-300/10 via-cyan-300/10 to-blue-300/10 blur-3xl animate-pulse animation-delay-4000" />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Decorative Sparkles */}
        <div className="absolute top-20 left-20 text-teal-400/20 animate-bounce">
          <Sparkles className="w-8 h-8" />
        </div>
        <div className="absolute bottom-32 right-32 text-emerald-400/20 animate-bounce animation-delay-1000">
          <Sparkles className="w-6 h-6" />
        </div>
      </div>

      {/* Left Side - Image Section */}
      <div className="hidden lg:flex items-center justify-center w-1/2 p-12 relative z-10">
        <div className="relative w-full max-w-lg">
          {/* Image Container with Glow Effect */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-emerald-400/20 rounded-3xl blur-2xl transform scale-110" />
            <div className="relative bg-gradient-to-br from-white/80 to-teal-50/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
              <Image
                src="/reading-guy.png"
                alt="Student Reading"
                width={550}
                height={550}
                className="object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>
          
          {/* Floating Feature Cards */}
          <div className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-xl border border-teal-100 animate-float">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">Secure</p>
                <p className="text-xs text-gray-600">Data Protected</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12 relative z-10">
        <div className="w-full max-w-md">
          {/* Main Card */}
          <div className="relative group">
            {/* Card Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity duration-500" />
            
            {/* Card Content */}
            <div className="relative backdrop-blur-xl bg-white/80 border border-white/20 shadow-2xl rounded-3xl px-8 py-10 lg:px-10 lg:py-12">
              {/* Logo Section */}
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
                    Create Your Account
                  </h1>
                  <p className="text-sm text-gray-600 mt-2">
                    Join us and start your journey today
                  </p>
                </div>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  {/* Full Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                          <User className="w-4 h-4 text-teal-500" />
                          Full Name
                        </FormLabel>
                        <FormControl>
                          <div className="relative group/input">
                            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400/0 via-emerald-400/0 to-cyan-400/0 group-hover/input:from-teal-400/10 group-hover/input:via-emerald-400/10 group-hover/input:to-cyan-400/10 transition-all duration-300 ${focusedField === 'name' ? 'from-teal-400/20 via-emerald-400/20 to-cyan-400/20' : ''}`} />
                            <Input
                              {...field}
                              onFocus={() => setFocusedField('name')}
                              onBlur={() => setFocusedField(null)}
                              placeholder="John Doe"
                              className="relative pl-12 text-black h-12 rounded-xl border-gray-200 bg-white/50 focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
                            />
                            <User className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${focusedField === 'name' ? 'text-teal-500' : 'text-gray-400'}`} />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  {/* Phone Number */}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                          <Phone className="w-4 h-4 text-teal-500" />
                          Phone Number
                        </FormLabel>
                        <FormControl>
                          <div className="relative group/input">
                            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400/0 via-emerald-400/0 to-cyan-400/0 group-hover/input:from-teal-400/10 group-hover/input:via-emerald-400/10 group-hover/input:to-cyan-400/10 transition-all duration-300 ${focusedField === 'phone' ? 'from-teal-400/20 via-emerald-400/20 to-cyan-400/20' : ''}`} />
                            <Input
                              {...field}
                              type="tel"
                              onFocus={() => setFocusedField('phone')}
                              onBlur={() => setFocusedField(null)}
                              placeholder="+1 (555) 123-4567"
                              className="relative pl-12 text-black h-12 rounded-xl border-gray-200 bg-white/50 focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
                            />
                            <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${focusedField === 'phone' ? 'text-teal-500' : 'text-gray-400'}`} />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                          <Mail className="w-4 h-4 text-teal-500" />
                          Email Address
                        </FormLabel>
                        <FormControl>
                          <div className="relative group/input">
                            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400/0 via-emerald-400/0 to-cyan-400/0 group-hover/input:from-teal-400/10 group-hover/input:via-emerald-400/10 group-hover/input:to-cyan-400/10 transition-all duration-300 ${focusedField === 'email' ? 'from-teal-400/20 via-emerald-400/20 to-cyan-400/20' : ''}`} />
                            <Input
                              {...field}
                              type="email"
                              onFocus={() => setFocusedField('email')}
                              onBlur={() => setFocusedField(null)}
                              placeholder="john.doe@example.com"
                              className="relative pl-12 text-black h-12 rounded-xl border-gray-200 bg-white/50 focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
                            />
                            <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${focusedField === 'email' ? 'text-teal-500' : 'text-gray-400'}`} />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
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
                          <Lock className="w-4 h-4 text-teal-500" />
                          Password
                        </FormLabel>
                        <FormControl>
                          <div className="relative group/input">
                            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400/0 via-emerald-400/0 to-cyan-400/0 group-hover/input:from-teal-400/10 group-hover/input:via-emerald-400/10 group-hover/input:to-cyan-400/10 transition-all duration-300 ${focusedField === 'password' ? 'from-teal-400/20 via-emerald-400/20 to-cyan-400/20' : ''}`} />
                            <Input
                              {...field}
                              type={showPassword ? 'text' : 'password'}
                              onFocus={() => setFocusedField('password')}
                              onBlur={() => setFocusedField(null)}
                              placeholder="Create a strong password"
                              className="relative pl-12 text-black pr-12 h-13  py-4 rounded-xl border-gray-200 bg-white/50 focus:bg-white text-black focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
                            />
                            <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 transition-colors duration-300 ${focusedField === 'password' ? 'text-teal-500' : 'text-gray-400'}`} />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-teal-500 transition-colors duration-200"
                            >
                              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full h-12 rounded-xl font-semibold text-white bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 hover:from-teal-600 hover:via-emerald-600 hover:to-teal-700 shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 mt-6"
                  >
                    {form.formState.isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating account...
                      </span>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </form>
              </Form>

              {/* Sign In Link */}
              <div className="mt-8 text-center">
                <p className="text-sm text-gray-600">
                  Already have an account?{' '}
                  <button
                    onClick={() => router.push('/signin')}
                    className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 transition-all duration-300 inline-flex items-center gap-1 group"
                  >
                    Sign In
                    <span className="inline-block transform group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};
