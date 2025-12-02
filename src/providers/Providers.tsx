'use client';

import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider } from 'next-themes';
import {
  AppToastContainer,
  AuthCheckContainer,
  GlobalLoadingContainer,
  GoogleAnalyticsContainer,
} from '@/components/common';
import {
  ThemeConfigProvider,
  IsMobileProvider,
  LoadingProvider,
  SocketProvider,
} from '@/contexts';
import { getQueryClient } from '@/utils/api';

export const queryClient = getQueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
        <IsMobileProvider>
          <SocketProvider>
            <LoadingProvider>
              <ThemeConfigProvider>{children}</ThemeConfigProvider>
              <AppToastContainer />
              <AuthCheckContainer />
              <GlobalLoadingContainer />
              <GoogleAnalyticsContainer />
              <ReactQueryDevtools initialIsOpen />
            </LoadingProvider>
          </SocketProvider>
        </IsMobileProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
