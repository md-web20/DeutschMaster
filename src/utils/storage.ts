import type { UiLang, UserProgress } from '../types/app'

const STORAGE_KEY = 'deutschmaster.progress.v1'
const UI_LANG_STORAGE_KEY = 'deutschmaster.uiLang.v1'
const UI_LANG_USER_CHOICE_KEY = 'deutschmaster.uiLang.userChoice.v1'

export function loadUiLang(): UiLang {
  const saved = window.localStorage.getItem(UI_LANG_STORAGE_KEY)
  if (saved === 'en' && window.localStorage.getItem(UI_LANG_USER_CHOICE_KEY) !== 'true') return 'both'
  if (saved === 'bn' || saved === 'en' || saved === 'both') return saved
  return 'both'
}

export function saveUiLang(lang: UiLang): void {
  window.localStorage.setItem(UI_LANG_STORAGE_KEY, lang)
  window.localStorage.setItem(UI_LANG_USER_CHOICE_KEY, 'true')
}

export const initialProgress: UserProgress = {
  srs: {},
  xp: 0,
  dailyStreak: 0,
  lastStudyDate: null,
  dailyReviews: 0,
  customSavedWords: [],
  writingCheckIns: [],
  speakingCheckIns: [],
  modelltestHistory: [],
  moduleScores: {
    vocab: 0,
    grammar: 0,
    lesen: 0,
    hoeren: 0,
    schreiben: 0,
    sprechen: 0,
  },
}

export interface ProgressStorage {
  load(): UserProgress
  save(progress: UserProgress): void
}

export const progressStorage: ProgressStorage = {
  load() {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialProgress

    try {
      const saved = JSON.parse(raw) as Partial<UserProgress>
      return {
        ...initialProgress,
        ...saved,
        srs: saved.srs ?? {},
        customSavedWords: saved.customSavedWords ?? [],
        writingCheckIns: saved.writingCheckIns ?? [],
        speakingCheckIns: saved.speakingCheckIns ?? [],
        modelltestHistory: saved.modelltestHistory ?? [],
        moduleScores: { ...initialProgress.moduleScores, ...saved.moduleScores },
      }
    } catch (error) {
      console.error('Could not read saved DeutschMaster progress.', error)
      return initialProgress
    }
  },
  save(progress) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  },
}
