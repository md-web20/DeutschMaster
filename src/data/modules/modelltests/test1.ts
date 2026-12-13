import type { ModelltestSet } from './types'

export const modelltest1: ModelltestSet = {
  id: 'goethe-b1-modelltest-1',
  level: 'B1',
  title: 'Modelltest 01',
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
}
