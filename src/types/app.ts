export type UiLang = 'bn' | 'en' | 'both'
export type Level = 'A1' | 'A2' | 'B1' | 'B2'
export type Article = 'der' | 'die' | 'das' | 'der/die' | 'die/das' | 'der/das' | null

export type VocabCategory =
  // Themen (বিষয়ভিত্তিক)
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
  | 'Prüfung & Dokumente'
  // Wortarten & Grundlagen (ব্যাকরণ ও মৌলিক)
  | 'Verben'
  | 'Adjektive & Adverbien'
  | 'Präpositionen'
  | 'Konnektoren'
  | 'Pronomen & Fragewörter'
  | 'Zeit, Zahlen & Maße'

export type VocabCategoryGroup = 'themen' | 'grundlagen'

export type VocabCategoryMeta = {
  id: VocabCategory
  group: VocabCategoryGroup
  labelDe: string
  labelBn: string
  labelEn: string
}

export const VOCAB_CATEGORY_GROUPS: Record<
  VocabCategoryGroup,
  { labelDe: string; labelBn: string; labelEn: string }
> = {
  themen: {
    labelDe: 'Themen',
    labelBn: 'বিষয়ভিত্তিক',
    labelEn: 'Topics',
  },
  grundlagen: {
    labelDe: 'Wortarten & Grundlagen',
    labelBn: 'ব্যাকরণগত পদ',
    labelEn: 'Grammar & Basics',
  },
}

export const VOCAB_CATEGORY_META: VocabCategoryMeta[] = [
  // Themen (12)
  {
    id: 'Alltag & Haus',
    group: 'themen',
    labelDe: 'Alltag & Haus',
    labelBn: 'দৈনন্দিন জীবন ও বাড়ি',
    labelEn: 'Daily Life & Home',
  },
  {
    id: 'Familie & Menschen',
    group: 'themen',
    labelDe: 'Familie & Menschen',
    labelBn: 'পরিবার ও মানুষ',
    labelEn: 'Family & People',
  },
  {
    id: 'Essen & Trinken',
    group: 'themen',
    labelDe: 'Essen & Trinken',
    labelBn: 'খাবার ও পানীয়',
    labelEn: 'Food & Drink',
  },
  {
    id: 'Arbeit & Beruf',
    group: 'themen',
    labelDe: 'Arbeit & Beruf',
    labelBn: 'কাজ ও পেশা',
    labelEn: 'Work & Career',
  },
  {
    id: 'Schule & Bildung',
    group: 'themen',
    labelDe: 'Schule & Bildung',
    labelBn: 'স্কুল ও শিক্ষা',
    labelEn: 'School & Education',
  },
  {
    id: 'Reisen & Verkehr',
    group: 'themen',
    labelDe: 'Reisen & Verkehr',
    labelBn: 'ভ্রমণ ও যানবাহন',
    labelEn: 'Travel & Transport',
  },
  {
    id: 'Gesundheit & Körper',
    group: 'themen',
    labelDe: 'Gesundheit & Körper',
    labelBn: 'স্বাস্থ্য ও শরীর',
    labelEn: 'Health & Body',
  },
  {
    id: 'Einkaufen & Geld',
    group: 'themen',
    labelDe: 'Einkaufen & Geld',
    labelBn: 'কেনাকাটা ও টাকা',
    labelEn: 'Shopping & Money',
  },
  {
    id: 'Freizeit & Medien',
    group: 'themen',
    labelDe: 'Freizeit & Medien',
    labelBn: 'অবসর ও মিডিয়া',
    labelEn: 'Leisure & Media',
  },
  {
    id: 'Natur & Umwelt',
    group: 'themen',
    labelDe: 'Natur & Umwelt',
    labelBn: 'প্রকৃতি ও পরিবেশ',
    labelEn: 'Nature & Environment',
  },
  {
    id: 'Gesellschaft & Meinung',
    group: 'themen',
    labelDe: 'Gesellschaft & Meinung',
    labelBn: 'সমাজ ও মতামত',
    labelEn: 'Society & Opinion',
  },
  {
    id: 'Prüfung & Dokumente',
    group: 'themen',
    labelDe: 'Prüfung & Dokumente',
    labelBn: 'পরীক্ষা ও কাগজপত্র',
    labelEn: 'Exam & Documents',
  },

  // Wortarten & Grundlagen (6)
  {
    id: 'Verben',
    group: 'grundlagen',
    labelDe: 'Verben',
    labelBn: 'ক্রিয়া (Verben)',
    labelEn: 'Verbs',
  },
  {
    id: 'Adjektive & Adverbien',
    group: 'grundlagen',
    labelDe: 'Adjektive & Adverbien',
    labelBn: 'বিশেষণ ও ক্রিয়া-বিশেষণ',
    labelEn: 'Adjectives & Adverbs',
  },
  {
    id: 'Präpositionen',
    group: 'grundlagen',
    labelDe: 'Präpositionen',
    labelBn: 'অব্যয় (Präpositionen)',
    labelEn: 'Prepositions',
  },
  {
    id: 'Konnektoren',
    group: 'grundlagen',
    labelDe: 'Konnektoren',
    labelBn: 'সংযোজক (Konnektoren)',
    labelEn: 'Connectors',
  },
  {
    id: 'Pronomen & Fragewörter',
    group: 'grundlagen',
    labelDe: 'Pronomen & Fragewörter',
    labelBn: 'সর্বনাম ও প্রশ্নবোধক শব্দ',
    labelEn: 'Pronouns & Question Words',
  },
  {
    id: 'Zeit, Zahlen & Maße',
    group: 'grundlagen',
    labelDe: 'Zeit, Zahlen & Maße',
    labelBn: 'সময়, সংখ্যা ও পরিমাপ',
    labelEn: 'Time, Numbers & Units',
  },
]

export type VocabItem = {
  id: string
  level: Level
  chapter?: string
  category: VocabCategory
  word: string
  article: Article
  isPlural?: boolean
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
  level: Level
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