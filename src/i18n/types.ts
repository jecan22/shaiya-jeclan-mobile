export type AppLanguage = 'es' | 'en' | 'ro';

export const LANGUAGE_STORAGE_KEY = 'shaiya_language_v1';

export interface LanguageOption {
  code: AppLanguage;
  shortLabel: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'es', shortLabel: 'ES', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', flag: '🇬🇧' },
  { code: 'ro', shortLabel: 'RO', nativeName: 'Română', flag: '🇷🇴' },
];
