import { renderHook } from '@testing-library/react';

type PersonalColorTheme = 'light' | 'dark' | 'system';

const { personalPreferencesState } = vi.hoisted(() => ({
  personalPreferencesState: {
    preferences: {
      colorTheme: 'system' as PersonalColorTheme,
      accentTheme: 'green',
      narrationMode: false,
      showDebugUI: false,
    },
    isLoading: false,
    isUpdating: false,
    setPreferences: vi.fn(),
  },
}));

vi.mock('./usePersonalPreferences', () => ({
  usePersonalPreferences: () => personalPreferencesState,
}));

import { useAccentTheme } from './useAccentTheme';

describe('useAccentTheme', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.documentElement.dataset.accentTheme = '';
    personalPreferencesState.preferences = {
      colorTheme: 'system' as PersonalColorTheme,
      accentTheme: 'green',
      narrationMode: false,
      showDebugUI: false,
    };
    personalPreferencesState.isLoading = false;
    personalPreferencesState.isUpdating = false;
  });

  it('exposes the current accent theme from the shared preferences hook', () => {
    personalPreferencesState.preferences = {
      colorTheme: 'system' as PersonalColorTheme,
      accentTheme: 'blue',
      narrationMode: false,
      showDebugUI: false,
    };

    const { result } = renderHook(() => useAccentTheme());

    expect(result.current.accentTheme).toBe('blue');
    expect(result.current.isLoading).toBe(false);
  });

  it('updates the DOM attribute when setting a new accent', () => {
    const { result } = renderHook(() => useAccentTheme());

    result.current.setAccentTheme('blue');

    expect(document.documentElement.dataset.accentTheme).toBe('blue');
  });

  it('updates local storage when setting a new accent', () => {
    const { result } = renderHook(() => useAccentTheme());

    result.current.setAccentTheme('purple');

    expect(window.localStorage.getItem('roomote-accent-theme')).toBe('purple');
  });

  it('passes accent updates through the shared preferences hook', () => {
    const { result } = renderHook(() => useAccentTheme());

    result.current.setAccentTheme('red');

    expect(personalPreferencesState.setPreferences).toHaveBeenCalledWith({
      accentTheme: 'red',
    });
  });

  it('exposes loading and updating flags', () => {
    personalPreferencesState.isLoading = true;
    personalPreferencesState.isUpdating = true;

    const { result } = renderHook(() => useAccentTheme());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isUpdating).toBe(true);
  });
});
