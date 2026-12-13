import type { LearningLevel } from '../../../types/modules'

export type ModelltestModule = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen'

export type ModelltestSet = {
  id: string
  level: LearningLevel
  isLocked?: boolean
  durations?: Partial<Record<ModelltestModule, number>>
  title: string
  description: string
  descriptionBn: string
  readingExerciseIds: string[]
  listeningExerciseIds: string[]
  writingTaskIds: string[]
  speakingPlanningTaskId: string
  speakingPresentationTopicId: string
  speakingDiscussionIds: string[]
}

export const modelltestDurations: Record<ModelltestModule, number> = {
  lesen: 65 * 60,
  hoeren: 40 * 60,
  schreiben: 60 * 60,
  sprechen: 15 * 60,
}

export function createLockedModelltest(number: number): ModelltestSet {
  return {
    id: `unseenTest${number}`,
    level: 'B1',
    isLocked: true,
    title: `Modelltest ${String(number).padStart(2, '0')}`,
    description: 'This unseen exam set is reserved for a future release.',
    descriptionBn: 'এই নতুন পরীক্ষার সেটটি ভবিষ্যৎ প্রকাশের জন্য সংরক্ষিত।',
    readingExerciseIds: [],
    listeningExerciseIds: [],
    writingTaskIds: [],
    speakingPlanningTaskId: '',
    speakingPresentationTopicId: '',
    speakingDiscussionIds: [],
  }
}
