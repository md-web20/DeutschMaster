export type UiLang = 'bn' | 'en' | 'both'
export type Level = 'A1' | 'A2' | 'B1' | 'B2'
export type Article = 'der' | 'die' | 'das' | null

export type VocabCategory =
  | 'Alltag & Haus'
  | 'Familie & Menschen'
  | 'Essen & Trinken'
  | 'Arbeit & Beruf'
  | 'Schule & Bildung'
  | 'Reisen & Verkehr'
  | 'Gesundheit & Körper'
  | 'Einkaufen & Geld'
  | 'Freizeit & Medien'
  | 'Natur & Umwelt'
  | 'Gesellschaft & Meinung'
  | 'Verben'
  | 'Präpositionen'
  | 'Konnektoren'

export type VocabItem = {
  id: string
  level: Level
  chapter?: string
  category: VocabCategory
  word: string
  article: Article
  pluralOrForms: string
  wordSplitter?: string
  pronunciationBn?: string
  grammarTag?: string
  proTipBn?: string
  proTipEn?: string
  meaningBn: string
  meaningEn: string
  exampleDe: string
  examplePronunciationBn?: string
  exampleBn: string
  exampleEn: string
  isImportant?: boolean
  importance?: 'high' | 'medium' | 'basic'
}

export type GrammarSegment = {
  text: string
  role?: 'subject' | 'verb' | 'object' | 'connector'
}

export type GrammarRule = {
  id: string
  level: Extract<Level, 'A1' | 'A2' | 'B1'>
  chapter?: string
  titleEn: string
  titleBn: string
  explanationEn: string
  explanationBn: string
  examples: {
    segments: GrammarSegment[]
    pronunciationBn?: string
    meaningEn: string
    meaningBn: string
  }[]
  fillBlank: {
    prompt: string
    choices: string[]
    answer: string
    explanationEn: string
    explanationBn: string
  }
  wordOrder: {
    tokens: string[]
    answer: string[]
    explanationEn: string
    explanationBn: string
  }
}

export type SrsStatus = 'new' | 'learning' | 'mastered'
export type GoetheModule = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen'
export type ProgressModule = 'vocab' | 'grammar' | GoetheModule
export type ModuleScores = Record<ProgressModule, number>

export type WritingCheckIn = {
  taskId: string
  completedAt: string
  wordCount: number
  selfScore: number
}

export type SpeakingCheckIn = {
  taskId: string
  completedAt: string
  selfScore: number
}

export type ModelltestModuleScores = Record<'lesen' | 'hoeren' | 'schreiben' | 'sprechen', number>

export type ModelltestAttempt = {
  id: string
  testId: string
  title: string
  completedAt: string
  score: number
  passed: boolean
  moduleScores: ModelltestModuleScores
}

export type UserProgress = {
  srs: Record<string, SrsStatus>
  xp: number
  dailyStreak: number
  lastStudyDate: string | null
  dailyReviews: number
  customSavedWords: VocabItem[]
  moduleScores: ModuleScores
  writingCheckIns: WritingCheckIn[]
  speakingCheckIns: SpeakingCheckIn[]
  modelltestHistory: ModelltestAttempt[]
}
