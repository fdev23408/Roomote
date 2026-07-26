'use client';

import { useAccentTheme } from '@/hooks/useAccentTheme';
import { useColorTheme } from '@/hooks/useColorTheme';
import { useNarrationMode } from '@/hooks/useNarrationMode';
import type {
  PersonalAccentTheme,
  PersonalColorTheme,
} from '@/types/preferences';

import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Settings2,
  Switch,
} from '@/components/system';

import { Section } from './Section';

const COLOR_THEME_OPTIONS: ReadonlyArray<{
  label: string;
  value: PersonalColorTheme;
}> = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'Auto', value: 'system' },
];

const ACCENT_THEME_OPTIONS: ReadonlyArray<{
  label: string;
  value: PersonalAccentTheme;
  swatchLight: string;
  swatchDark: string;
}> = [
  {
    label: 'Green (Roomote)',
    value: 'green',
    swatchLight: 'oklch(0.675 0.2 120)',
    swatchDark: 'oklch(0.9 0.2 117)',
  },
  {
    label: 'Blue',
    value: 'blue',
    swatchLight: '#1e9bff',
    swatchDark: '#52b4ff',
  },
  { label: 'Red', value: 'red', swatchLight: '#ef4444', swatchDark: '#f87171' },
  {
    label: 'Purple',
    value: 'purple',
    swatchLight: '#8b5cf6',
    swatchDark: '#a78bfa',
  },
  {
    label: 'Orange',
    value: 'orange',
    swatchLight: '#f97316',
    swatchDark: '#fb923c',
  },
  {
    label: 'Teal',
    value: 'teal',
    swatchLight: '#14b8a6',
    swatchDark: '#2dd4bf',
  },
  {
    label: 'Pink',
    value: 'pink',
    swatchLight: '#ec4899',
    swatchDark: '#f472b6',
  },
  {
    label: 'Cyan',
    value: 'cyan',
    swatchLight: '#06b6d4',
    swatchDark: '#22d3ee',
  },
  {
    label: 'Indigo',
    value: 'indigo',
    swatchLight: '#6366f1',
    swatchDark: '#818cf8',
  },
  {
    label: 'Amber',
    value: 'amber',
    swatchLight: '#f59e0b',
    swatchDark: '#fbbf24',
  },
];

function AccentSwatch({ color }: { color: string }) {
  return (
    <span
      className="inline-block size-3 rounded-full border border-foreground/10 shrink-0"
      style={{ backgroundColor: color }}
      aria-hidden="true"
    />
  );
}

export function UserPreferencesSection() {
  const {
    colorTheme,
    isLoading: isThemeLoading,
    isUpdating: isThemeUpdating,
    setColorTheme,
  } = useColorTheme();
  const {
    accentTheme,
    isLoading: isAccentLoading,
    isUpdating: isAccentUpdating,
    setAccentTheme,
  } = useAccentTheme();
  const { enabled, isLoading, isUpdating, setEnabled } = useNarrationMode();
  const isThemeDisabled = isThemeLoading || isThemeUpdating;
  const isAccentDisabled = isAccentLoading || isAccentUpdating;

  return (
    <Section icon={Settings2} title="Preferences">
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex gap-2 items-center">
            <Label htmlFor="color-theme" className="font-semibold">
              Color mode
            </Label>
            <Select
              disabled={isThemeDisabled}
              value={colorTheme}
              onValueChange={(value) =>
                setColorTheme(value as PersonalColorTheme)
              }
            >
              <SelectTrigger
                id="color-theme"
                aria-label="Color mode"
                className="w-full sm:w-44"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COLOR_THEME_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 items-center">
            <Label htmlFor="accent-theme" className="font-semibold">
              Accent theme
            </Label>
            <Select
              disabled={isAccentDisabled}
              value={accentTheme}
              onValueChange={(value) =>
                setAccentTheme(value as PersonalAccentTheme)
              }
            >
              <SelectTrigger
                id="accent-theme"
                aria-label="Accent theme"
                className="w-full sm:w-44"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ACCENT_THEME_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <span className="flex items-center gap-1.5">
                      <AccentSwatch color={option.swatchLight} />
                      {option.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-3">
          <Switch
            aria-label="Toggle narration mode"
            checked={enabled}
            disabled={isLoading || isUpdating}
            onCheckedChange={setEnabled}
          />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Narration mode
            </p>
            <p className="text-sm text-foreground">
              Streamline conversations, keeping only text messages and LLM
              thoughts.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
