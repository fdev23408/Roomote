import {
  DEFAULT_PERSONAL_PREFERENCES,
  isPersonalAccentTheme,
  isPersonalColorTheme,
  PERSONAL_ACCENT_THEME_STORAGE_KEY,
  PERSONAL_ACCENT_THEMES,
  PERSONAL_THEME_STORAGE_KEY,
  type PersonalAccentTheme,
  type PersonalColorTheme,
} from '@/types/preferences';

type ResolvedPersonalColorTheme = Exclude<PersonalColorTheme, 'system'>;

const UNSAFE_JS_CODE_CHARS: Record<string, string> = {
  '<': '\\u003C',
  '>': '\\u003E',
  '/': '\\u002F',
  '\b': '\\b',
  '\f': '\\f',
  '\n': '\\n',
  '\r': '\\r',
  '\t': '\\t',
  '\0': '\\0',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

export function escapeJsonForJsCode(json: string): string {
  return json.replace(
    /[<>/\b\f\n\r\t\0\u2028\u2029]/g,
    (ch) => UNSAFE_JS_CODE_CHARS[ch] ?? ch,
  );
}

export function resolveBootColorTheme(
  storedTheme: unknown,
  systemPrefersDark: boolean,
): ResolvedPersonalColorTheme {
  const theme = isPersonalColorTheme(storedTheme)
    ? storedTheme
    : DEFAULT_PERSONAL_PREFERENCES.colorTheme;

  if (theme === 'system') {
    return systemPrefersDark ? 'dark' : 'light';
  }

  return theme;
}

export function resolveBootAccentTheme(
  storedAccent: unknown,
): PersonalAccentTheme {
  return isPersonalAccentTheme(storedAccent)
    ? storedAccent
    : DEFAULT_PERSONAL_PREFERENCES.accentTheme;
}

export function getThemeBootScript(): string {
  const colorStorageKeyLiteral = escapeJsonForJsCode(
    JSON.stringify(PERSONAL_THEME_STORAGE_KEY),
  );
  const accentStorageKeyLiteral = escapeJsonForJsCode(
    JSON.stringify(PERSONAL_ACCENT_THEME_STORAGE_KEY),
  );
  const validAccents = escapeJsonForJsCode(
    JSON.stringify(PERSONAL_ACCENT_THEMES),
  );
  const defaultAccent = escapeJsonForJsCode(
    JSON.stringify(DEFAULT_PERSONAL_PREFERENCES.accentTheme),
  );
  return `(function(){try{var d=document.documentElement;var t=localStorage.getItem(${colorStorageKeyLiteral});var r=t==="light"||t==="dark"||t==="system"?t:"system";var c=r==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":r==="system"?"light":r;d.classList.remove("light","dark");d.classList.add(c);d.style.colorScheme=c;var a=localStorage.getItem(${accentStorageKeyLiteral});var v=${validAccents};var da=${defaultAccent};d.dataset.accentTheme=v.indexOf(a)>-1?a:da;}catch(e){}})();`;
}
