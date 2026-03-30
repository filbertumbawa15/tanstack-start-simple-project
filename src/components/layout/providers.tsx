'use client';
import React from 'react';
import ThemeProvider from './ThemeToggle/theme-provider';
import { SessionProvider } from 'next-auth/react';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store/store';

// 1. Import dynamic dari next/dynamic
import dynamic from 'next/dynamic';

// 2. Hapus import statis yang lama:
// import { LoadingOverlay } from '../custom-ui/LoadingOverlay';

// 3. Buat import dinamis dengan ssr: false
// Karena LoadingOverlay adalah 'named export' (export const), kita pakai .then(mod => mod.LoadingOverlay)
const LoadingOverlay = dynamic(
  () => import('../custom-ui/LoadingOverlay').then((mod) => mod.LoadingOverlay),
  {
    ssr: false, // <--- INI KUNCINYA: Jangan render di server (build time)
  }
);

export default function Providers({ children }: { children: React.ReactNode }) {
  const { isLoading, isProcessing } = useSelector(
    (state: RootState) => state.loading
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      value={{ light: 'light', dark: 'dark' }}
    >
      {/* Saat build, komponen ini akan diabaikan oleh server.
         Saat di browser, baru akan didownload dan dirender.
      */}
      <LoadingOverlay
        isLoading={isLoading || false}
        isProcessing={isProcessing || false}
      />
      <SessionProvider
        refetchInterval={0}
        refetchOnWindowFocus={true}
      >
        {children}
      </SessionProvider>
    </ThemeProvider>
  );
}