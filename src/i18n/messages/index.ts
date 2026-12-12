import type { Locale } from '../config';
import { ja, type JaMessages } from './ja';
import { en } from './en';
import { ko } from './ko';
import { es } from './es';
import { zh } from './zh';
import { ru } from './ru';

export type MessageKey = keyof JaMessages;
export type Messages = Record<MessageKey, string>;

export const messages: Record<Locale, Messages> = {
  ja,
  en,
  ko,
  es,
  zh,
  ru,
};

export { ja };
