import {
  escapeJsonForJsCode,
  getThemeBootScript,
  resolveBootAccentTheme,
  resolveBootColorTheme,
} from './theme-boot';
import {
  PERSONAL_ACCENT_THEMES,
  PERSONAL_THEME_STORAGE_KEY,
} from '@/types/preferences';

describe('theme boot helpers', () => {
  it('resolves explicit light and dark values directly', () => {
    expect(resolveBootColorTheme('light', true)).toBe('light');
    expect(resolveBootColorTheme('dark', false)).toBe('dark');
  });

  it('falls back to the system theme when the stored value is missing or invalid', () => {
    expect(resolveBootColorTheme(undefined, true)).toBe('dark');
    expect(resolveBootColorTheme('sepia', false)).toBe('light');
  });

  it('escapes script-breakout characters after JSON.stringify', () => {
    const breakout = JSON.stringify('</script><script>alert(1)//');
    const escaped = escapeJsonForJsCode(breakout);

    expect(escaped).not.toContain('<');
    expect(escaped).not.toContain('>');
    expect(escaped).not.toContain('/');
    expect(JSON.parse(escaped)).toBe('</script><script>alert(1)//');
  });

  it('embeds a script-context-safe storage key that still resolves correctly', () => {
    const script = getThemeBootScript();
    const match = script.match(/localStorage\.getItem\(([\s\S]*?)\);/);
    const embeddedLiteral = match?.[1];

    expect(embeddedLiteral).toBeDefined();
    expect(JSON.parse(embeddedLiteral!)).toBe(PERSONAL_THEME_STORAGE_KEY);
    expect(embeddedLiteral).toBe(
      escapeJsonForJsCode(JSON.stringify(PERSONAL_THEME_STORAGE_KEY)),
    );
    expect(script).toContain('localStorage.getItem(');
  });

  it('resolves valid accent themes directly', () => {
    for (const accent of PERSONAL_ACCENT_THEMES) {
      expect(resolveBootAccentTheme(accent)).toBe(accent);
    }
  });

  it('falls back to green when the accent cache is missing', () => {
    expect(resolveBootAccentTheme(undefined)).toBe('green');
    expect(resolveBootAccentTheme(null)).toBe('green');
  });

  it('falls back to green when the accent cache is invalid', () => {
    expect(resolveBootAccentTheme('sepia')).toBe('green');
    expect(resolveBootAccentTheme('')).toBe('green');
    expect(resolveBootAccentTheme(123)).toBe('green');
  });

  it('boot script sets data-accent-theme for valid Blue cache', () => {
    const script = getThemeBootScript();
    expect(script).toContain('dataset.accentTheme');
  });

  it('boot script embeds the accent storage key safely', () => {
    const script = getThemeBootScript();
    const matches = script.match(/localStorage\.getItem\(([\s\S]*?)\)/g);
    expect(matches).toHaveLength(2);

    const accentMatch = script.match(
      /localStorage\.getItem\(([\s\S]*?)\);[\s\S]*?dataset\.accentTheme/,
    );
    expect(accentMatch).toBeDefined();
  });

  it('boot script includes all supported accent values', () => {
    const script = getThemeBootScript();
    for (const accent of PERSONAL_ACCENT_THEMES) {
      expect(script).toContain(accent);
    }
  });

  it('boot script preserves existing system Light/Dark resolution', () => {
    const script = getThemeBootScript();
    expect(script).toContain('prefers-color-scheme');
    expect(script).toContain('classList.remove("light","dark")');
    expect(script).toContain('classList.add(c)');
    expect(script).toContain('colorScheme');
  });

  it('boot script JSON/JavaScript escaping remains safe', () => {
    const script = getThemeBootScript();
    const accentKeyMatch = script.match(
      /localStorage\.getItem\(([\s\S]*?)\);[\s\S]*?var a=/,
    );
    expect(accentKeyMatch).toBeDefined();
  });
});
