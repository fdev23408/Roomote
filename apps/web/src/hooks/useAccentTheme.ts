'use client';

import { useCallback } from 'react';

import { usePersonalPreferences } from './usePersonalPreferences';
import {
  PERSONAL_ACCENT_THEME_STORAGE_KEY,
  type PersonalAccentTheme,
} from '@/types/preferences';

export function useAccentTheme() {
  const { preferences, isLoading, isUpdating, setPreferences } =
    usePersonalPreferences({
      errorMessage: 'Failed to update accent theme.',
    });

  const setAccentTheme = useCallback(
    (accentTheme: PersonalAccentTheme) => {
      document.documentElement.dataset.accentTheme = accentTheme;
      window.localStorage.setItem(
        PERSONAL_ACCENT_THEME_STORAGE_KEY,
        accentTheme,
      );
      setPreferences({ accentTheme });
    },
    [setPreferences],
  );

  return {
    accentTheme: preferences.accentTheme,
    isLoading,
    isUpdating,
    setAccentTheme,
  };
}
