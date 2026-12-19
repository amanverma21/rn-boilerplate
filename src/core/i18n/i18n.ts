import { getLocales } from 'expo-localization';

import type en from './locales/en';

export type Translations = typeof en;
export type Language = 'en' | 'hi';

type Leaves<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Leaves<T[K], `${P}${K}.`>;
}[keyof T & string];

/** Every valid key, e.g. 'auth.title'. Typos are compile errors. */
export type TranslationKey = Leaves<Translations>;

export const SUPPORTED_LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
];

// Lazy require keeps unused locales out of the startup path.
const loaders: Record<Language, () => Translations> = {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  en: () => require('./locales/en').default,
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  hi: () => require('./locales/hi').default,
};

export const getDeviceLanguage = (): Language => {
  const code = getLocales()[0]?.languageCode;
  return code === 'hi' ? 'hi' : 'en';
};

const lookup = (dict: Translations, key: string): string | undefined => {
  let node: unknown = dict;
  for (const part of key.split('.')) {
    if (typeof node !== 'object' || node === null) return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === 'string' ? node : undefined;
};

/** Translate `key` for `lang`, with `{{var}}` interpolation and English fallback. */
export const translate = (
  lang: Language,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string => {
  const text = lookup(loaders[lang](), key) ?? lookup(loaders.en(), key) ?? key;
  if (!vars) return text;
  return text.replace(/\{\{(\w+)\}\}/g, (_, name: string) => String(vars[name] ?? `{{${name}}}`));
};
