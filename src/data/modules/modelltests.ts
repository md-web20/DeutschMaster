import type { LearningLevel } from '../../types/modules'

export type ModelltestModule = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen'

export type ModelltestSet = {
  id: string
  level: LearningLevel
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

export const modelltests: ModelltestSet[] = [
  {
    id: 'goethe-b1-modelltest-1',
    level: 'B1',
    title: 'Modelltest 1',
    description: 'A complete timed practice set using all five Lesen parts, all four Hören parts, the three Schreiben tasks, and each Sprechen task format.',
    descriptionBn: 'পাঁচটি Lesen অংশ, চারটি Hören অংশ, তিনটি Schreiben কাজ এবং সব Sprechen পরীক্ষার ধরনসহ সম্পূর্ণ সময়-নির্ধারিত অনুশীলন সেট।',
    readingExerciseIds: [
      'lesen-blog-neue-stadt',
      'lesen-anzeigen-freizeit',
      'lesen-zuordnung-kurse',
      'lesen-meinung-umwelt',
      'lesen-regeln-hausordnung',
    ],
    listeningExerciseIds: [
      'hoeren-ansage-bibliothek',
      'hoeren-gespraech-termin',
      'hoeren-interview-freizeit',
      'hoeren-diskussion-wohnen',
    ],
    writingTaskIds: [
      'schreiben-teil-1-email',
      'schreiben-teil-2-forum',
      'schreiben-teil-3-entschuldigung',
    ],
    speakingPlanningTaskId: 'sprechen-plan-abschied',
    speakingPresentationTopicId: 'praesentation-soziale-medien',
    speakingDiscussionIds: ['sprechen-feedback-1', 'sprechen-question-1', 'sprechen-response-1'],
  },
  {
    id: 'a1-warm-up-1',
    level: 'A1',
    title: 'A1 · Warm-up 1',
    description: 'A short level-appropriate practice set. It is not an official Goethe-Zertifikat B1 exam.',
    descriptionBn: 'স্তর অনুযায়ী সংক্ষিপ্ত অনুশীলন। এটি অফিসিয়াল Goethe-Zertifikat B1 পরীক্ষা নয়।',
    durations: { lesen: 10 * 60, hoeren: 8 * 60, schreiben: 10 * 60, sprechen: 5 * 60 },
    readingExerciseIds: ['lesen-a1-kurze-nachricht'],
    listeningExerciseIds: ['hoeren-a1-treffpunkt'],
    writingTaskIds: ['schreiben-a1-kurze-nachricht'],
    speakingPlanningTaskId: 'sprechen-plan-a1-kaffee',
    speakingPresentationTopicId: 'praesentation-a1-mein-tag',
    speakingDiscussionIds: ['sprechen-a1-frage'],
  },
  {
    id: 'a2-review-1',
    level: 'A2',
    title: 'A2 · Review 1',
    description: 'A short A2 bridge practice set. It is not an official Goethe-Zertifikat B1 exam.',
    descriptionBn: 'A2 থেকে B1-এ যাওয়ার সংক্ষিপ্ত অনুশীলন। এটি অফিসিয়াল Goethe-Zertifikat B1 পরীক্ষা নয়।',
    durations: { lesen: 15 * 60, hoeren: 12 * 60, schreiben: 15 * 60, sprechen: 8 * 60 },
    readingExerciseIds: ['lesen-blog-neue-stadt'],
    listeningExerciseIds: ['hoeren-ansage-bibliothek'],
    writingTaskIds: ['schreiben-teil-1-email'],
    speakingPlanningTaskId: 'sprechen-plan-ausflug',
    speakingPresentationTopicId: 'praesentation-oeffentliche-verkehrsmittel',
    speakingDiscussionIds: ['sprechen-a2-frage'],
  },
]
