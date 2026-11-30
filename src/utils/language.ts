import type { UiLang } from '../types/app'

export function uiText(lang: UiLang, en: string, bn: string): string {
  return lang === 'en' ? en : bn
}

export function learningText(lang: UiLang, en: string, bn: string): string {
  return lang === 'bn' ? bn : lang === 'both' ? `${en} · ${bn}` : en
}
