export const PERSONAL_COLOR_THEMES = ['light', 'dark', 'system'] as const;
export const PERSONAL_THEME_STORAGE_KEY = 'roomote-color-theme';

export type PersonalColorTheme = (typeof PERSONAL_COLOR_THEMES)[number];

export function isPersonalColorTheme(
  value: unknown,
): value is PersonalColorTheme {
  return (
    typeof value === 'string' &&
    PERSONAL_COLOR_THEMES.includes(value as PersonalColorTheme)
  );
}

export const PERSONAL_ACCENT_THEMES = [
  'green',
  'blue',
  'red',
  'purple',
  'orange',
  'teal',
  'pink',
  'cyan',
  'indigo',
  'amber',
] as const;
export const PERSONAL_ACCENT_THEME_STORAGE_KEY = 'roomote-accent-theme';

export type PersonalAccentTheme = (typeof PERSONAL_ACCENT_THEMES)[number];

export function isPersonalAccentTheme(
  value: unknown,
): value is PersonalAccentTheme {
  return (
    typeof value === 'string' &&
    PERSONAL_ACCENT_THEMES.includes(value as PersonalAccentTheme)
  );
}

export interface PersonalPreferences {
  colorTheme: PersonalColorTheme;
  accentTheme: PersonalAccentTheme;
  narrationMode: boolean;
  showDebugUI: boolean;
}

export type PersonalPreferencesUpdate = Partial<PersonalPreferences>;

export const DEFAULT_PERSONAL_PREFERENCES: PersonalPreferences = {
  colorTheme: 'system',
  accentTheme: 'green',
  narrationMode: false,
  showDebugUI: false,
};
