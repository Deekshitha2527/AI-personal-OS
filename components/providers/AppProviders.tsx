"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            background: '#333',
            color: '#fff',
          },
          className: 'dark:bg-gray-800 dark:text-white dark:border dark:border-gray-700',
        }}
      />
    </ThemeProvider>
  );
}
