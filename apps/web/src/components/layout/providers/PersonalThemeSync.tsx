'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

import { usePersonalPreferences } from '@/hooks/usePersonalPreferences';
import { useUser } from '@/hooks/useUser';
import {
  PERSONAL_ACCENT_THEME_STORAGE_KEY,
  PERSONAL_THEME_STORAGE_KEY,
} from '@/types/preferences';

export function PersonalThemeSync() {
  const { isSignedIn } = useUser();
  const { preferences, isLoading } = usePersonalPreferences({
    enabled: isSignedIn,
  });
  const { theme, setTheme } = useTheme();
  const wasSignedInRef = useRef(isSignedIn);

  useEffect(() => {
    if (wasSignedInRef.current && !isSignedIn) {
      window.localStorage.removeItem(PERSONAL_THEME_STORAGE_KEY);
      window.localStorage.removeItem(PERSONAL_ACCENT_THEME_STORAGE_KEY);
      document.documentElement.dataset.accentTheme = 'green';

      if (theme !== 'system') {
        setTheme('system');
      }
    }

    wasSignedInRef.current = isSignedIn;

    if (!isSignedIn || isLoading) {
      return;
    }

    if (theme !== preferences.colorTheme) {
      setTheme(preferences.colorTheme);
      return;
    }

    if (
      window.localStorage.getItem(PERSONAL_THEME_STORAGE_KEY) !==
      preferences.colorTheme
    ) {
      window.localStorage.setItem(
        PERSONAL_THEME_STORAGE_KEY,
        preferences.colorTheme,
      );
    }

    const currentAccent = document.documentElement.dataset.accentTheme;
    if (currentAccent !== preferences.accentTheme) {
      document.documentElement.dataset.accentTheme = preferences.accentTheme;
    }

    if (
      window.localStorage.getItem(PERSONAL_ACCENT_THEME_STORAGE_KEY) !==
      preferences.accentTheme
    ) {
      window.localStorage.setItem(
        PERSONAL_ACCENT_THEME_STORAGE_KEY,
        preferences.accentTheme,
      );
    }
  }, [
    isLoading,
    isSignedIn,
    preferences.colorTheme,
    preferences.accentTheme,
    setTheme,
    theme,
  ]);

  return null;
}
