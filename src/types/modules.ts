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
  evidenceKeywords?: string[]
  targetClue?: BilingualText
  xrayEn: string
  xrayBn: string
  distractorTrap?: BilingualText
  evidenceSnippet?: string
}

export type ReadingExercise = {
  id: string
  lessonNumber?: number
  part: 1 | 2 | 3 | 4 | 5
  level: LearningLevel
  title: string
  titleBn: string
  instruction: BilingualText
  passage: string
  questions: ModuleQuestion[]
  glossary: Record<string, GlossaryEntry>
  strategyTip?: BilingualText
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
  lessonNumber?: number
  part: 1 | 2 | 3 | 4
  level: LearningLevel
  title: string
  titleBn: string
  instruction: BilingualText
  playLimit: 1 | 2
  dialogue: ListeningLine[]
  questions: ListeningQuestion[]
  glossary: Record<string, GlossaryEntry>
  strategyTip?: BilingualText
}

export type TaskGuideStep = {
  stepTitle: BilingualText
  instruction: BilingualText
  starterPhrase?: string
}

export type SpeakingTask = {
  lessonNumber?: number
  stepByStepGuide?: TaskGuideStep[]
  mustInclude?: BilingualText[]
  avoidMistakes?: BilingualText[]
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
  lessonNumber?: number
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
  stepByStepGuide?: TaskGuideStep[]
  mustInclude?: BilingualText[]
  avoidMistakes?: BilingualText[]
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

export type PlanningTask = SpeakingTask & {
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

export type PresentationTopic = SpeakingTask & {
  id: string
  level: LearningLevel
  title: string
  titleBn: string
  slides: PresentationSlide[]
}

export type DiscussionPrompt = SpeakingTask & {
  id: string
  level: LearningLevel
  prompt: BilingualText
  sampleAnswer: SpeakingPhrase
}

export type SpeakingTaskItem =
  | { kind: 'planning'; lessonNumber: number; task: PlanningTask }
  | { kind: 'presentation'; lessonNumber: number; task: PresentationTopic }
  | { kind: 'discussion'; lessonNumber: number; task: DiscussionPrompt }
