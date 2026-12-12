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
  tutorWeaknesses: {},
  completedGrammarRules: {},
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

function validTutorWeaknesses(value: unknown): UserProgress['tutorWeaknesses'] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, entry]) => {
      if (!entry || typeof entry !== 'object') return []
      const weakness = entry as Partial<UserProgress['tutorWeaknesses'][string]>
      if (
        typeof weakness.count !== 'number'
        || !Number.isFinite(weakness.count)
        || typeof weakness.lastSeen !== 'string'
        || typeof weakness.labelBn !== 'string'
        || typeof weakness.labelEn !== 'string'
      ) return []
      return [[key, {
        count: Math.max(0, weakness.count),
        lastSeen: weakness.lastSeen,
        labelBn: weakness.labelBn,
        labelEn: weakness.labelEn,
      }]]
    }),
  )
}

function validCompletedGrammarRules(value: unknown): NonNullable<UserProgress['completedGrammarRules']> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, entry]) => {
      if (!entry || typeof entry !== 'object') return []
      const completion = entry as { score?: unknown; total?: unknown }
      if (
        typeof completion.score !== 'number'
        || !Number.isInteger(completion.score)
        || typeof completion.total !== 'number'
        || !Number.isInteger(completion.total)
        || completion.total < 1
        || completion.score < 0
        || completion.score > completion.total
      ) return []
      return [[key, { score: completion.score, total: completion.total }]]
    }),
  )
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
        tutorWeaknesses: validTutorWeaknesses(saved.tutorWeaknesses),
        completedGrammarRules: validCompletedGrammarRules(saved.completedGrammarRules),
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
