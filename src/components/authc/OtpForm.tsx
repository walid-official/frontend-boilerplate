'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
// import { Mail,  } from 'lucide-react';
import { toast } from 'sonner';
import { useVerifyOtp, useSendOtp, forgotPasswordOtp } from '@/apis';
import { HOME_PATH } from '@/constants';
import { handleErrorToast } from '@/utils';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Lock, Eye, EyeOff, Sparkles , Shield, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from '@/components/ui/form';

const OTP_SIZE = 6;
const COUNTDOWN_SECONDS = 300;

interface Props {
  email: string;
  isVerifyOnly: boolean;
}

const formSchema = z.object({
  identifier: z.string().min(1, 'Identifier is required'),
  otp: z.string().length(OTP_SIZE, { message: `Enter ${OTP_SIZE} digits` }),
});

export const OTPForm: React.FC<Props> = ({ email, isVerifyOnly }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const type = searchParams.get('t');

  const isRegisterVerification = type === 'register';

  const verifyOtpMutation = useVerifyOtp();
  const sendOtpMutation = useSendOtp();

  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_SECONDS);
  const [isResending, setIsResending] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { identifier: '', otp: '' },
  });

  useEffect(() => {
    form.setValue('identifier', email);
  }, [email, form]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleResendOtp = async () => {
    try {
      setIsResending(true);
      await sendOtpMutation.mutateAsync(email);
      toast.success('A new OTP has been sent!');
      setTimeLeft(COUNTDOWN_SECONDS);
    } catch (err: any) {
      handleErrorToast(err);
    } finally {
      setIsResending(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setError('');
      const payload = { identifier: values.identifier, otp: values.otp };

      if (isRegisterVerification) {
        const response = await verifyOtpMutation.mutateAsync(payload);
        toast.success(response?.message || 'Email verified!');
        localStorage.removeItem('pending_verification_email');

        router.push(`/signin?redirect=${encodeURIComponent(redirect || HOME_PATH)}`);
      } else {
        const ret = await forgotPasswordOtp(payload.identifier, payload.otp, isVerifyOnly);
        toast.success(ret?.message ?? 'OTP submitted');

        if (isVerifyOnly) {
          router.push(`/signin?redirect=${encodeURIComponent(redirect || HOME_PATH)}`);
        } else {
          localStorage.setItem('userotp', payload.otp);
          router.push(
            `/setpassword?email=${payload.identifier}&redirect=${encodeURIComponent(
              redirect || HOME_PATH
            )}`
          );
        }
      }
    } catch (err: any) {
      handleErrorToast(err);
      setError(err?.response?.data?.message || 'Invalid OTP, try again.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, index: number, otpValue: string) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 1) {
      const newOtp = otpValue.substring(0, index) + value + otpValue.substring(index + 1);
      form.setValue('otp', newOtp);

      if (value && index + 1 < OTP_SIZE) {
        const next = document.getElementById(`otp${index + 2}`) as HTMLInputElement;
        next?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !e.currentTarget.value && index > 0) {
      const prev = document.getElementById(`otp${index}`) as HTMLInputElement;
      prev?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_SIZE);
    if (pasted.length === OTP_SIZE) {
      form.setValue('otp', pasted);
      const last = document.getElementById(`otp${OTP_SIZE}`) as HTMLInputElement;
      last?.focus();
    }
  };

  return (
    <div
      className="
        relative flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden 
      "
    >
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



      <div
        className="
          relative w-full max-w-md rounded-3xl 
          bg-white/20 backdrop-blur-2xl shadow-2xl border border-white/30
          p-10
        "
      >

          
        {/* Glow Aqua Ring */}
        <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-teal-500/40 to-cyan-300/40 blur-2xl"></div>

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center text-sm font-medium text-black/80 hover:text-black transition"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image src="/logo.png" width={150} height={50} alt="logo" />
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center shadow-lg">
            {isRegisterVerification ? (
              <Shield className="h-8 w-8 text-black" />
            ) : (
              <Mail className="h-8 w-8 text-black" />
            )}
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-black drop-shadow-lg">
            {isRegisterVerification ? 'Verify Your Email' : 'Enter OTP'}
          </h2>

          <p className="mt-1 text-sm text-black/80">
            A verification code has been sent to <span className="font-semibold">{email}</span>
          </p>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

            {/* OTP Inputs */}
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="flex justify-center gap-3">
                      {Array.from({ length: OTP_SIZE }).map((_, index) => (
                        <Input
                          key={index}
                          id={`otp${index + 1}`}
                          type="text"
                          maxLength={1}
                          inputMode="numeric"
                          className="
                            h-14 w-14 rounded-xl bg-white/30 text-black 
                            border border-white/40 text-center text-2xl font-bold
                            placeholder-white/50 
                            shadow-inner
                            focus:bg-white/50 focus:border-teal-200 focus:shadow-lg
                            transition-all
                          "
                          value={field.value?.[index] || ''}
                          onChange={(e) => handleInputChange(e, index, field.value ?? '')}
                          onKeyDown={(e) => handleKeyDown(e, index + 1)}
                          onPaste={handlePaste}
                          autoFocus={index === 0}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage className="text-black pt-1" />
                </FormItem>
              )}
            />

            {/* Error Message */}
            {error && (
              <div className="rounded-xl bg-red-500/20 text-center py-3">
                <p className="text-sm text-red-100">{error}</p>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              className="
                w-full h-12 rounded-xl font-semibold text-white bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 hover:from-teal-600 hover:via-emerald-600 hover:to-teal-700 shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 mt-6
              "
              disabled={form.formState.isSubmitting || verifyOtpMutation.isPending}
            >
              {(form.formState.isSubmitting || verifyOtpMutation.isPending)
                ? 'Verifying...'
                : 'Verify Now'}
            </Button>
          </form>
        </Form>

        {/* Footer */}
        <div className="mt-6 text-center text-black/80 text-sm">
          {timeLeft > 0 ? (
            <p>
              Resend OTP in{' '}
              <span className="font-semibold text-black">{formatTime(timeLeft)}</span>
            </p>
          ) : (
            <button
              disabled={isResending}
              onClick={handleResendOtp}
              className="text-black font-semibold hover:underline"
            >
              {isResending ? 'Sending...' : 'Resend OTP'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
