import { describe, expect, it } from 'vitest';

import {
  DEFAULT_PERSONAL_PREFERENCES,
  isPersonalAccentTheme,
  isPersonalColorTheme,
} from '@/types/preferences';

describe('normalizePersonalPreferences accent theme', () => {
  it('falls back to green when accent_theme is missing', () => {
    expect(DEFAULT_PERSONAL_PREFERENCES.accentTheme).toBe('green');
  });

  it('accepts valid accent theme values', () => {
    expect(isPersonalAccentTheme('green')).toBe(true);
    expect(isPersonalAccentTheme('blue')).toBe(true);
    expect(isPersonalAccentTheme('red')).toBe(true);
    expect(isPersonalAccentTheme('purple')).toBe(true);
    expect(isPersonalAccentTheme('orange')).toBe(true);
    expect(isPersonalAccentTheme('teal')).toBe(true);
    expect(isPersonalAccentTheme('pink')).toBe(true);
    expect(isPersonalAccentTheme('cyan')).toBe(true);
    expect(isPersonalAccentTheme('indigo')).toBe(true);
    expect(isPersonalAccentTheme('amber')).toBe(true);
  });

  it('rejects invalid accent theme values', () => {
    expect(isPersonalAccentTheme('')).toBe(false);
    expect(isPersonalAccentTheme('sepia')).toBe(false);
    expect(isPersonalAccentTheme(undefined)).toBe(false);
    expect(isPersonalAccentTheme(null)).toBe(false);
    expect(isPersonalAccentTheme(123)).toBe(false);
  });

  it('color theme and accent theme validators are independent', () => {
    expect(isPersonalColorTheme('light')).toBe(true);
    expect(isPersonalAccentTheme('light')).toBe(false);
    expect(isPersonalColorTheme('green')).toBe(false);
    expect(isPersonalAccentTheme('green')).toBe(true);
  });

  it('default preferences include both color and accent themes', () => {
    expect(DEFAULT_PERSONAL_PREFERENCES.colorTheme).toBe('system');
    expect(DEFAULT_PERSONAL_PREFERENCES.accentTheme).toBe('green');
    expect(DEFAULT_PERSONAL_PREFERENCES.narrationMode).toBe(false);
    expect(DEFAULT_PERSONAL_PREFERENCES.showDebugUI).toBe(false);
  });
});
