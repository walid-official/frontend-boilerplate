'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

type ThemeMode = 'light' | 'dark';

type ThemeConfigContextType = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

const ThemeConfigContext = createContext<ThemeConfigContextType>({
  mode: 'light',
  setMode: () => {},
});

type Props = {
  children: React.ReactNode;
};

export const ThemeConfigProvider = ({ children }: Props) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mode, setModeState] = useState<ThemeMode>('light');

  useEffect(() => {
    if (resolvedTheme === 'dark') {
      setModeState('dark');
    } else {
      setModeState('light');
    }
  }, [resolvedTheme]);

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    setTheme(newMode);
  };

  return (
    <ThemeConfigContext.Provider value={{ mode, setMode }}>
      <div className={mode === 'dark' ? 'dark' : 'light'}>{children}</div>
    </ThemeConfigContext.Provider>
  );
};

export function useThemeConfig() {
  const context = useContext(ThemeConfigContext);
  if (!context) {
    throw new Error('useThemeConfig must be used within a ThemeConfigProvider');
  }
  return context;
}
