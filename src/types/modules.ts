import type { Article } from './app'

export type BilingualText = {
  en: string
  bn: string
}

export type LearningLevel = 'A1' | 'A2' | 'B1'

export type GlossaryEntry = {
  word: string
  meaningEn: string
  meaningBn: string
  article?: Exclude<Article, null>
  pluralOrForms?: string
}

export type ModuleQuestion = {
  id: string
  prompt: BilingualText
  choices: string[]
  answer: string
  evidence: string
  keyword: string
  synonym: string
  xrayEn: string
  xrayBn: string
}

export type ReadingExercise = {
  id: string
  part: 1 | 2 | 3 | 4 | 5
  level: LearningLevel
  title: string
  titleBn: string
  instruction: BilingualText
  passage: string
  questions: ModuleQuestion[]
  glossary: Record<string, GlossaryEntry>
}

export type ListeningLine = {
  speaker: string
  text: string
}

export type ListeningQuestion = ModuleQuestion & {
  kind: 'multiple-choice' | 'true-false'
}

export type ListeningExercise = {
  id: string
  part: 1 | 2 | 3 | 4
  level: LearningLevel
  title: string
  titleBn: string
  instruction: BilingualText
  playLimit: 1 | 2
  dialogue: ListeningLine[]
  questions: ListeningQuestion[]
  glossary: Record<string, GlossaryEntry>
}

export type WritingPhrase = {
  id: string
  group: 'Opening' | 'Transition' | 'Opinion' | 'Closing'
  german: string
  en: string
  bn: string
}

export type WritingTask = {
  id: string
  part: 1 | 2 | 3
  level: LearningLevel
  title: string
  titleBn: string
  format: BilingualText
  prompt: BilingualText
  points: BilingualText[]
  minutes: 10 | 15 | 20 | 25
  minWords: number
  maxWords: number
  modelAnswer: string
  modelTranslation: BilingualText
}

export type SpeakingPhrase = {
  id: string
  level?: LearningLevel
  group: string
  german: string
  pronunciationBn?: string
  en: string
  bn: string
}

export type PlanningStep = {
  id: string
  title: BilingualText
  dialogue: {
    speaker: string
    german: string
    pronunciationBn?: string
    en: string
    bn: string
  }[]
}

export type PlanningTask = {
  id: string
  level: LearningLevel
  title: string
  titleBn: string
  situation: BilingualText
  steps: PlanningStep[]
}

export type PresentationSlide = {
  number: 1 | 2 | 3 | 4 | 5
  title: BilingualText
  sentences: {
    german: string
    pronunciationBn?: string
    en: string
    bn: string
  }[]
}

export type PresentationTopic = {
  id: string
  level: LearningLevel
  title: string
  titleBn: string
  slides: PresentationSlide[]
}

export type DiscussionPrompt = {
  id: string
  level: LearningLevel
  prompt: BilingualText
  sampleAnswer: SpeakingPhrase
}
