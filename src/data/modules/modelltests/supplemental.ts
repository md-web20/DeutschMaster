import type { ModelltestSet } from './types'

export const supplementalModelltests: ModelltestSet[] = [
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
