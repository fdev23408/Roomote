import { render } from '@testing-library/react';

type PersonalColorTheme = 'light' | 'dark' | 'system';

const { personalPreferencesState, themeState, userState } = vi.hoisted(() => ({
  personalPreferencesState: {
    preferences: {
      colorTheme: 'system' as PersonalColorTheme,
      accentTheme: 'green',
      narrationMode: false,
      showDebugUI: false,
    },
    isLoading: false,
  },
  themeState: {
    theme: 'system',
    setTheme: vi.fn(),
  },
  userState: {
    isSignedIn: true,
    user: null,
  },
}));

vi.mock('next-themes', () => ({
  useTheme: () => themeState,
}));

vi.mock('@/hooks/usePersonalPreferences', () => ({
  usePersonalPreferences: () => personalPreferencesState,
}));

vi.mock('@/hooks/useUser', () => ({
  useUser: () => userState,
}));

import { PersonalThemeSync } from './PersonalThemeSync';

describe('PersonalThemeSync', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    document.documentElement.dataset.accentTheme = '';
    personalPreferencesState.preferences = {
      colorTheme: 'system' as PersonalColorTheme,
      accentTheme: 'green',
      narrationMode: false,
      showDebugUI: false,
    };
    personalPreferencesState.isLoading = false;
    themeState.theme = 'system';
    userState.isSignedIn = true;
  });

  it('applies the saved theme after preferences have loaded', () => {
    personalPreferencesState.preferences = {
      colorTheme: 'dark' as PersonalColorTheme,
      accentTheme: 'green',
      narrationMode: false,
      showDebugUI: false,
    };
    themeState.theme = 'system';

    render(<PersonalThemeSync />);

    expect(themeState.setTheme).toHaveBeenCalledWith('dark');
  });

  it('does not sync while preferences are still loading', () => {
    personalPreferencesState.isLoading = true;
    personalPreferencesState.preferences = {
      colorTheme: 'dark' as PersonalColorTheme,
      accentTheme: 'green',
      narrationMode: false,
      showDebugUI: false,
    };
    themeState.theme = 'system';

    render(<PersonalThemeSync />);

    expect(themeState.setTheme).not.toHaveBeenCalled();
  });

  it('does not override browser storage when the viewer is signed out', () => {
    userState.isSignedIn = false;
    themeState.theme = 'dark';

    render(<PersonalThemeSync />);

    expect(themeState.setTheme).not.toHaveBeenCalled();
  });

  it('clears the Roomote theme cache and resets to system after sign-out', () => {
    themeState.theme = 'dark';
    window.localStorage.setItem('roomote-color-theme', 'dark');

    const { rerender } = render(<PersonalThemeSync />);

    userState.isSignedIn = false;
    rerender(<PersonalThemeSync />);

    expect(themeState.setTheme).toHaveBeenCalledWith('system');
    expect(window.localStorage.getItem('roomote-color-theme')).toBeNull();
  });

  it('backfills the Roomote theme storage key when the page theme already matches the saved preference', () => {
    personalPreferencesState.preferences = {
      colorTheme: 'light' as PersonalColorTheme,
      accentTheme: 'green',
      narrationMode: false,
      showDebugUI: false,
    };
    themeState.theme = 'light';
    window.localStorage.removeItem('roomote-color-theme');

    render(<PersonalThemeSync />);

    expect(themeState.setTheme).not.toHaveBeenCalled();
    expect(window.localStorage.getItem('roomote-color-theme')).toBe('light');
  });

  it('applies the account accent to the DOM after preferences load', () => {
    personalPreferencesState.preferences = {
      colorTheme: 'light' as PersonalColorTheme,
      accentTheme: 'blue',
      narrationMode: false,
      showDebugUI: false,
    };
    themeState.theme = 'light';
    document.documentElement.dataset.accentTheme = 'green';

    render(<PersonalThemeSync />);

    expect(document.documentElement.dataset.accentTheme).toBe('blue');
  });

  it('copies the account accent to local storage', () => {
    personalPreferencesState.preferences = {
      colorTheme: 'light' as PersonalColorTheme,
      accentTheme: 'purple',
      narrationMode: false,
      showDebugUI: false,
    };
    themeState.theme = 'light';
    window.localStorage.removeItem('roomote-accent-theme');

    render(<PersonalThemeSync />);

    expect(window.localStorage.getItem('roomote-accent-theme')).toBe('purple');
  });

  it('replaces stale local accent value with account value', () => {
    personalPreferencesState.preferences = {
      colorTheme: 'light' as PersonalColorTheme,
      accentTheme: 'blue',
      narrationMode: false,
      showDebugUI: false,
    };
    themeState.theme = 'light';
    window.localStorage.setItem('roomote-accent-theme', 'red');

    render(<PersonalThemeSync />);

    expect(window.localStorage.getItem('roomote-accent-theme')).toBe('blue');
  });

  it('does not synchronize accent before preferences finish loading', () => {
    personalPreferencesState.isLoading = true;
    personalPreferencesState.preferences = {
      colorTheme: 'light' as PersonalColorTheme,
      accentTheme: 'blue',
      narrationMode: false,
      showDebugUI: false,
    };
    themeState.theme = 'light';
    document.documentElement.dataset.accentTheme = 'green';

    render(<PersonalThemeSync />);

    expect(document.documentElement.dataset.accentTheme).toBe('green');
  });

  it('sign-out removes both storage keys', () => {
    themeState.theme = 'system';
    window.localStorage.setItem('roomote-color-theme', 'dark');
    window.localStorage.setItem('roomote-accent-theme', 'blue');

    const { rerender } = render(<PersonalThemeSync />);

    userState.isSignedIn = false;
    rerender(<PersonalThemeSync />);

    expect(window.localStorage.getItem('roomote-color-theme')).toBeNull();
    expect(window.localStorage.getItem('roomote-accent-theme')).toBeNull();
  });

  it('sign-out restores Green accent', () => {
    themeState.theme = 'system';
    document.documentElement.dataset.accentTheme = 'blue';

    const { rerender } = render(<PersonalThemeSync />);

    userState.isSignedIn = false;
    rerender(<PersonalThemeSync />);

    expect(document.documentElement.dataset.accentTheme).toBe('green');
  });
});
